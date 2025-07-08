import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SwitchesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll({
    search,
    skip,
    limit,
  }: {
    search?: string;
    skip?: number;
    limit?: number;
  }) {
    return this.prisma.switches.findMany({
      where: {
        name: {
          startsWith: search,
          mode: 'insensitive',
        },
      },
      skip,
      take: limit,
    });
  }
}
