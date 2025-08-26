import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateBuildDto } from './dto/create-build.dto';
import { UpdateBuildDto } from './dto/update-build.dto';
import { ProcessedBuildData } from './dto/processed-build.dto';
import { ComponentProcessorResult } from './interfaces/component-processor.interface';
import { PrismaService } from '../prisma/prisma.service';
import { CasesService } from '../cases/cases.service';
import { PcbsService } from '../pcbs/pcbs.service';
import { PlatesService } from '../plates/plates.service';
import { SwitchesService } from '../switches/switches.service';
import { KeycapsService } from '../keycaps/keycaps.service';
import { StabilizersService } from '../stabilizers/stabilizers.service';
import { GcsImageService } from '../images/gcs-image.service';

@Injectable()
export class BuildsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly casesService: CasesService,
    private readonly pcbsService: PcbsService,
    private readonly platesService: PlatesService,
    private readonly switchesService: SwitchesService,
    private readonly keycapsService: KeycapsService,
    private readonly stabilizersService: StabilizersService,
    private readonly gcsImageService: GcsImageService,
  ) {}

  private async processComponentIds(buildData: CreateBuildDto | UpdateBuildDto): Promise<ProcessedBuildData> {
    const processedData = { ...buildData };


    // Helper function to process a single component type
    const processComponent = async (
      customValue: string | undefined,
      catalogId: number | undefined, 
      partOfKit: boolean | undefined,
      componentName: string,
      findByNameFn: (name: string) => Promise<number | null>
    ): Promise<ComponentProcessorResult> => {
      // Scenario A: Part of Kit - all other fields should be null/empty
      if (partOfKit) {
        return {
          [`${componentName}Id`]: null,
          [`custom${componentName.charAt(0).toUpperCase() + componentName.slice(1)}`]: null,
        };
      }

      // Scenario B: Catalog item selected - ID provided, custom should be null
      if (catalogId) {
        return {
          [`${componentName}Id`]: catalogId,
          [`custom${componentName.charAt(0).toUpperCase() + componentName.slice(1)}`]: null,
        };
      }

      // Scenario C: Try to find component by custom string name
      if (customValue) {
        const foundId = await findByNameFn(customValue);
        if (foundId) {
          return {
            [`${componentName}Id`]: foundId,
            [`custom${componentName.charAt(0).toUpperCase() + componentName.slice(1)}`]: null,
          };
        }
      }

      // Scenario D: Custom string (including empty string) - only custom field used
      return {
        [`${componentName}Id`]: null,
        [`custom${componentName.charAt(0).toUpperCase() + componentName.slice(1)}`]: customValue || null,
      };
    };

    // Process each component type
    const caseFields = await processComponent(processedData.customCase, processedData.caseId, false, 'case', this.casesService.findByName.bind(this.casesService));
    Object.assign(processedData, caseFields);

    const pcbFields = await processComponent(processedData.customPcb, processedData.pcbId, processedData.pcbPartOfKit, 'pcb', this.pcbsService.findByName.bind(this.pcbsService));
    Object.assign(processedData, pcbFields);

    const plateFields = await processComponent(processedData.customPlate, processedData.plateId, processedData.platePartOfKit, 'plate', this.platesService.findByName.bind(this.platesService));
    Object.assign(processedData, plateFields);

    const switchesFields = await processComponent(processedData.customSwitches, processedData.switchesId, processedData.switchesPartOfKit, 'switches', this.switchesService.findByName.bind(this.switchesService));
    Object.assign(processedData, switchesFields);

    const keycapsFields = await processComponent(processedData.customKeycaps, processedData.keycapsId, processedData.keycapsPartOfKit, 'keycaps', this.keycapsService.findByName.bind(this.keycapsService));
    Object.assign(processedData, keycapsFields);

    const stabilizersFields = await processComponent(processedData.customStabilizers, processedData.stabilizersId, processedData.stabilizersPartOfKit, 'stabilizers', this.stabilizersService.findByName.bind(this.stabilizersService));
    Object.assign(processedData, stabilizersFields);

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
      },
      include: {
        case: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        pcb: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        plate: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        switches: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        keycaps: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        stabilizers: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
      },
    });
  }

  async findAll(userId: number) {
    const builds = await this.prisma.build.findMany({
      where: { 
        userId,
        hide: false // Filter out hidden builds
      },
      include: {
        case: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        pcb: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        plate: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        switches: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        keycaps: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        stabilizers: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
      },
    });

    return builds;
  }

  async findOne(id: number, userId: number) {
    const build = await this.prisma.build.findFirst({
      where: { id, userId },
      include: {
        case: true,
        pcb: true,
        plate: true,
        switches: true,
        keycaps: true,
        stabilizers: true,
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

    if (!build) {
      return null;
    }

    return build;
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
        ...(processedData.stabilizersId && { customStabilizers: null }),
      },
      include: {
        case: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        pcb: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        plate: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        switches: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        keycaps: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        stabilizers: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
      },
    });
  }

  async remove(id: number, userId: number) {
    // First, verify the build belongs to the user and get images
    const build = await this.prisma.build.findFirst({
      where: { id, userId },
      select: { id: true, photos: true },
    });

    if (!build) {
      throw new NotFoundException('Build not found or user does not have access');
    }

    // Delete images from GCS (if any exist)
    if (build.photos && build.photos.length > 0) {
      const deleteImagePromises = build.photos.map(imageUrl => 
        this.gcsImageService.deleteBuildImage(imageUrl)
      );
      
      // Don't await - delete images in background, don't block build deletion
      Promise.all(deleteImagePromises).catch(error => {
        console.warn('Some images failed to delete:', error);
      });
    }

    return this.prisma.build.delete({
      where: { id },
    });
  }

  async findAllPublic(userId?: number, sortBy: string = 'newest', limit: number = 10, cursor?: string) {
    let whereClause: any = {
      AND: [
        // Filter out hidden builds
        { hide: false },
        // Filter out builds from hidden users
        { user: { hide: false } },
      ],
    };
    
    // Filter out builds that have been reported by the current user
    // AND filter out builds from users that have been reported by the current user
    if (userId) {
      whereClause.AND.push(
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
        }
      );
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
        case: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        pcb: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        plate: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        switches: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        keycaps: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        stabilizers: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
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
        commentCount: build.commentCount,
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

  async getSuggestedTags(components: {
    caseId?: number;
    pcbId?: number;
    plateId?: number;
    switchesId?: number;
    keycapsId?: number;
    stabilizersId?: number;
    customCase?: string;
    customPcb?: string;
    customPlate?: string;
    customSwitches?: string;
    customKeycaps?: string;
    customStabilizers?: string;
    // Alternative naming that frontend actually sends
    case?: string;
    pcb?: string;
    plate?: string;
    switches?: string;
    keycaps?: string;
    stabilizers?: string;
    casePartOfKit?: boolean;
    pcbPartOfKit?: boolean;
    platePartOfKit?: boolean;
    switchesPartOfKit?: boolean;
    keycapsPartOfKit?: boolean;
    stabilizersPartOfKit?: boolean;
  }): Promise<string[]> {
    const allTags: Set<string> = new Set();


    // Process all components in parallel for better performance
    const componentLookups: Promise<{ type: string; id: number | null }>[] = [];

    // Cases - check both ID and name lookup
    const caseName = components.case || components.customCase;
    if (!components.casePartOfKit && (components.caseId || caseName)) {
      componentLookups.push(
        (async () => {
          const id = components.caseId || (caseName ? await this.casesService.findByName(caseName) : null);
          return { type: 'case', id };
        })()
      );
    }

    // PCBs - check both ID and name lookup
    const pcbName = components.pcb || components.customPcb;
    if (!components.pcbPartOfKit && (components.pcbId || pcbName)) {
      componentLookups.push(
        (async () => {
          const id = components.pcbId || (pcbName ? await this.pcbsService.findByName(pcbName) : null);
          return { type: 'pcb', id };
        })()
      );
    }

    // Plates - check both ID and name lookup
    const plateName = components.plate || components.customPlate;
    if (!components.platePartOfKit && (components.plateId || plateName)) {
      componentLookups.push(
        (async () => {
          const id = components.plateId || (plateName ? await this.platesService.findByName(plateName) : null);
          return { type: 'plate', id };
        })()
      );
    }

    // Switches - check both ID and name lookup
    const switchesName = components.switches || components.customSwitches;
    if (!components.switchesPartOfKit && (components.switchesId || switchesName)) {
      componentLookups.push(
        (async () => {
          const id = components.switchesId || (switchesName ? await this.switchesService.findByName(switchesName) : null);
          return { type: 'switches', id };
        })()
      );
    }

    // Keycaps - check both ID and name lookup
    const keycapsName = components.keycaps || components.customKeycaps;
    if (!components.keycapsPartOfKit && (components.keycapsId || keycapsName)) {
      componentLookups.push(
        (async () => {
          const id = components.keycapsId || (keycapsName ? await this.keycapsService.findByName(keycapsName) : null);
          return { type: 'keycaps', id };
        })()
      );
    }

    // Stabilizers - check both ID and name lookup
    const stabilizersName = components.stabilizers || components.customStabilizers;
    if (!components.stabilizersPartOfKit && (components.stabilizersId || stabilizersName)) {
      componentLookups.push(
        (async () => {
          const id = components.stabilizersId || (stabilizersName ? await this.stabilizersService.findByName(stabilizersName) : null);
          return { type: 'stabilizers', id };
        })()
      );
    }

    // Wait for all lookups to complete
    const resolvedComponents = await Promise.all(componentLookups);
    const validComponents = resolvedComponents.filter(comp => comp.id !== null);

    // Now get tags for all valid components in parallel
    const tagPromises = validComponents.map(async (comp) => {
      switch (comp.type) {
        case 'case':
          return this.casesService.getTags([comp.id!]);
        case 'pcb':
          return this.pcbsService.getTags([comp.id!]);
        case 'plate':
          return this.platesService.getTags([comp.id!]);
        case 'switches':
          return this.switchesService.getTags([comp.id!]);
        case 'keycaps':
          return this.keycapsService.getTags([comp.id!]);
        case 'stabilizers':
          return this.stabilizersService.getTags([comp.id!]);
        default:
          return [];
      }
    });

    const tagResults = await Promise.all(tagPromises);
    
    // Combine all tags
    tagResults.forEach(tags => {
      tags.forEach(tag => allTags.add(tag));
    });

    return Array.from(allTags).sort();
  }
}
