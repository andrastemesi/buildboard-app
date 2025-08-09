import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateBuildDto } from './dto/create-build.dto';
import { UpdateBuildDto } from './dto/update-build.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BuildsService {
  constructor(private prisma: PrismaService) {}

  private async processComponentIds(buildData: CreateBuildDto | UpdateBuildDto) {
    const processedData = { ...buildData };

    // Helper function to check if a custom string matches a component in the database
    const findComponentByName = async (tableName: string, customName: string) => {
      if (!customName?.trim()) return null;
      
      const component = await this.prisma[tableName].findFirst({
        where: {
          name: {
            equals: customName.trim(),
            mode: 'insensitive',
          },
        },
      });
      
      return component;
    };

    // Process Case
    if (processedData.customCase && !processedData.caseId) {
      const caseComponent = await findComponentByName('case', processedData.customCase);
      if (caseComponent) {
        processedData.caseId = caseComponent.id;
        // Don't delete customCase here - we'll handle clearing it in the update call
      }
    }

    // Process PCB
    if (processedData.customPcb && !processedData.pcbId) {
      const pcbComponent = await findComponentByName('pcb', processedData.customPcb);
      if (pcbComponent) {
        processedData.pcbId = pcbComponent.id;
        // Don't delete customPcb here - we'll handle clearing it in the update call
      }
    }

    // Process Plate
    if (processedData.customPlate && !processedData.plateId) {
      const plateComponent = await findComponentByName('plate', processedData.customPlate);
      if (plateComponent) {
        processedData.plateId = plateComponent.id;
        // Don't delete customPlate here - we'll handle clearing it in the update call
      }
    }

    // Process Switches
    if (processedData.customSwitches && !processedData.switchesId) {
      const switchesComponent = await findComponentByName('switches', processedData.customSwitches);
      if (switchesComponent) {
        processedData.switchesId = switchesComponent.id;
        // Don't delete customSwitches here - we'll handle clearing it in the update call
      }
    }

    // Process Keycaps
    if (processedData.customKeycaps && !processedData.keycapsId) {
      const keycapsComponent = await findComponentByName('keycaps', processedData.customKeycaps);
      if (keycapsComponent) {
        processedData.keycapsId = keycapsComponent.id;
        // Don't delete customKeycaps here - we'll handle clearing it in the update call
      }
    }

    return processedData;
  }

  async create(createBuildDto: CreateBuildDto, userId: number) {
    // Check if user has reached the build limit (30 builds)
    const buildCount = await this.prisma.build.count({
      where: { userId },
    });

    if (buildCount >= 30) {
      throw new BadRequestException('You have reached the maximum limit of 30 builds');
    }

    const processedData = await this.processComponentIds(createBuildDto);
    
    return this.prisma.build.create({
      data: {
        userId,
        ...processedData,
      } as any,
    });
  }

  findAll(userId: number) {
    return this.prisma.build.findMany({
      where: { userId },
      include: {
        case: true,
        pcb: true,
        plate: true,
        switches: true,
        keycaps: true,
      },
    });
  }

  findOne(id: number, userId: number) {
    return this.prisma.build.findFirst({
      where: { id, userId },
      include: {
        case: true,
        pcb: true,
        plate: true,
        switches: true,
        keycaps: true,
        votes: userId ? {
          where: {
            userId,
          },
          select: {
            id: true,
          },
        } : false,
        reports: userId ? {
          where: {
            userId,
          },
          select: {
            id: true,
          },
        } : false,
      },
    });
  }

  async update(id: number, userId: number, updateBuildDto: UpdateBuildDto) {
    // First, verify the build belongs to the user
    const build = await this.prisma.build.findFirst({
      where: { id, userId },
    });

    if (!build) {
      throw new NotFoundException('Build not found or user does not have access');
    }

    const processedData = await this.processComponentIds(updateBuildDto);

    return this.prisma.build.update({
      where: { id },
      data: {
        ...processedData,
        // Explicitly set custom fields to null if they were converted to IDs
        ...(processedData.caseId && { customCase: null }),
        ...(processedData.pcbId && { customPcb: null }),
        ...(processedData.plateId && { customPlate: null }),
        ...(processedData.switchesId && { customSwitches: null }),
        ...(processedData.keycapsId && { customKeycaps: null }),
      } as any,
      include: {
        case: true,
        pcb: true,
        plate: true,
        switches: true,
        keycaps: true,
      },
    });
  }

  async remove(id: number, userId: number) {
    // First, verify the build belongs to the user
    const build = await this.prisma.build.findFirst({
      where: { id, userId },
    });

    if (!build) {
      throw new NotFoundException('Build not found or user does not have access');
    }

    return this.prisma.build.delete({
      where: { id },
    });
  }

  async findAllPublic(userId?: number, sortBy: string = 'newest', limit: number = 10, cursor?: string) {
    let whereClause: any = {};
    
    // Filter out builds that have been reported by the current user
    // AND filter out builds from users that have been reported by the current user
    if (userId) {
      whereClause = {
        AND: [
          {
            reports: {
              none: {
                userId: userId,
              },
            },
          },
          {
            user: {
              reportedBy: {
                none: {
                  userId: userId,
                },
              },
            },
          },
        ],
      };
    }
    
    // Add time filter for trending (last 3 days)
    if (sortBy === 'trending') {
      const threeDaysAgo = new Date();
      threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);
      whereClause.createdAt = {
        gte: threeDaysAgo,
      };
    }
    
    // Use cursor-based pagination for all sorting types
    if (cursor) {
      if (sortBy === 'newest') {
        // Simple cursor: Get builds with ID less than cursor (older builds)
        const cursorId = parseInt(cursor);
        whereClause.id = {
          lt: cursorId,
        };
      } else if (sortBy === 'top' || sortBy === 'trending') {
        // Composite cursor: Parse "voteCount:id" format
        const [voteCountStr, idStr] = cursor.split(':');
        const cursorVoteCount = parseInt(voteCountStr);
        const cursorId = parseInt(idStr);
        
        whereClause = {
          ...whereClause, // Preserve existing filters (like createdAt for trending)
          OR: [
            {
              voteCount: {
                lt: cursorVoteCount,
              },
            },
            {
              AND: [
                {
                  voteCount: cursorVoteCount,
                },
                {
                  id: {
                    lt: cursorId,
                  },
                },
              ],
            },
          ],
        };
      }
    }
    
    // Build order by clause based on sort parameter
    let orderBy: any = { id: 'desc' }; // Default to newest by ID
    
    if (sortBy === 'top' || sortBy === 'trending') {
      orderBy = [
        { voteCount: 'desc' },
        { id: 'desc' } // Secondary sort by ID for consistency
      ];
    }
    
    // Get total count for pagination metadata
    const totalCount = await this.prisma.build.count();
    
    const builds = await this.prisma.build.findMany({
      where: whereClause,
      take: limit,
      orderBy,
      include: {
        user: {
          select: {
            id: true,
            username: true,
            profilePicture: true,
            createdAt: true,
            support: true,
            _count: {
              select: {
                builds: true,
              },
            },
          },
        },
        votes: userId ? {
          where: {
            userId,
          },
          select: {
            id: true,
          },
        } : false,
        reports: userId ? {
          where: {
            userId,
          },
          select: {
            id: true,
          },
        } : false,
      },
    });

    const processedBuilds = builds.map(build => {
      const daysSinceJoin = Math.floor((Date.now() - new Date(build.user.createdAt).getTime()) / (1000 * 60 * 60 * 24));
      
      let joinTier = 'recently';
      if (daysSinceJoin >= 1000) joinTier = '1000+';
      else if (daysSinceJoin >= 500) joinTier = '500+';
      else if (daysSinceJoin >= 200) joinTier = '200+';
      else if (daysSinceJoin >= 100) joinTier = '100+';
      else if (daysSinceJoin >= 50) joinTier = '50+';
      else if (daysSinceJoin >= 10) joinTier = '10+';
      else if (daysSinceJoin >= 3) joinTier = '3+';

      // Calculate if user is a "first user" (joined before 2025-09-30)
      const isFirstUser = new Date(build.user.createdAt) < new Date('2025-09-30');

      return {
        ...build,
        user: {
          ...build.user,
          buildCount: build.user._count.builds,
          joinTier,
          isFirstUser,
          createdAt: undefined,
          _count: undefined,
        },
        voteCount: build.voteCount,
        isVotedByUser: userId ? (build.votes && build.votes.length > 0) : false,
        isReportedByUser: userId ? (build.reports && build.reports.length > 0) : false,
        votes: undefined,
        reports: undefined,
      };
    });

    // Return paginated response with metadata
    let nextCursor: string | null = null;
    if (builds.length > 0) {
      const lastBuild = builds[builds.length - 1];
      if (sortBy === 'newest') {
        nextCursor = lastBuild.id.toString();
      } else if (sortBy === 'top' || sortBy === 'trending') {
        nextCursor = `${lastBuild.voteCount}:${lastBuild.id}`;
      }
    }

    return {
      builds: processedBuilds,
      pagination: {
        limit,
        totalCount: totalCount || 0,
        hasNextPage: builds.length === limit, // If we got full page, assume more exists
        cursor: nextCursor,
      }
    };
  }

  async toggleVote(buildId: number, userId: number) {
    // Check if build exists
    const build = await this.prisma.build.findUnique({
      where: { id: buildId },
    });

    if (!build) {
      throw new NotFoundException('Build not found');
    }

    // Prevent users from voting on their own builds
    if (build.userId === userId) {
      throw new BadRequestException('You cannot vote on your own build');
    }

    // Check if user already voted
    const existingVote = await this.prisma.vote.findUnique({
      where: {
        userId_buildId: {
          userId,
          buildId,
        },
      },
    });

    if (existingVote) {
      // Remove vote and decrement voteCount
      await this.prisma.$transaction([
        this.prisma.vote.delete({
          where: {
            userId_buildId: {
              userId,
              buildId,
            },
          },
        }),
        this.prisma.build.update({
          where: { id: buildId },
          data: {
            voteCount: {
              decrement: 1,
            },
          },
        }),
      ]);
      return { voted: false, message: 'Vote removed' };
    } else {
      // Add vote and increment voteCount
      await this.prisma.$transaction([
        this.prisma.vote.create({
          data: {
            userId,
            buildId,
          },
        }),
        this.prisma.build.update({
          where: { id: buildId },
          data: {
            voteCount: {
              increment: 1,
            },
          },
        }),
      ]);
      return { voted: true, message: 'Vote added' };
    }
  }

  async reportBuild(buildId: number, userId: number) {
    // Check if build exists
    const build = await this.prisma.build.findUnique({
      where: { id: buildId },
    });

    if (!build) {
      throw new NotFoundException('Build not found');
    }

    // Prevent users from reporting their own builds
    if (build.userId === userId) {
      throw new BadRequestException('You cannot report your own build');
    }

    // Check if user already reported this build
    const existingReport = await this.prisma.report.findUnique({
      where: {
        userId_buildId: {
          userId,
          buildId,
        },
      },
    });

    if (existingReport) {
      // Remove existing report
      await this.prisma.report.delete({
        where: {
          userId_buildId: {
            userId,
            buildId,
          },
        },
      });
      return { reported: false, message: 'Report removed successfully' };
    } else {
      // Add the report
      await this.prisma.report.create({
        data: {
          userId,
          buildId,
        },
      });
      return { reported: true, message: 'Build reported successfully' };
    }
  }
}
