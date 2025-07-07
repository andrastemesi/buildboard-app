import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBuildDto } from './dto/create-build.dto';
import { UpdateBuildDto } from './dto/update-build.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BuildsService {
  constructor(private prisma: PrismaService) {}

  create(createBuildDto: CreateBuildDto, userId: number) {
    return this.prisma.build.create({
      data: {
        userId,
        ...createBuildDto,
      },
    });
  }

  findAll(userId: number) {
    return this.prisma.build.findMany({
      where: { userId },
    });
  }

  findOne(id: number, userId: number) {
    return this.prisma.build.findFirst({
      where: { id, userId },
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

    return this.prisma.build.update({
      where: { id },
      data: updateBuildDto,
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

  findAllPublic() {
    return this.prisma.build.findMany();
  }
}
