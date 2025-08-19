import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CreateStabilizersDto {
  name: string;
  brand: string;
  mountingStyle: string;
  layoutSize: string;
  material: string;
}

@Injectable()
export class StabilizersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll({
    search,
    limit = 5,
  }: {
    search: string;
    limit?: number;
  }) {
    // Use raw SQL for concatenated search
    const results = await this.prisma.$queryRaw`
      SELECT id, brand, name 
      FROM "Stabilizers" 
      WHERE LOWER(CONCAT(brand, ' ', name)) LIKE LOWER(${`%${search.trim()}%`})
         OR LOWER(brand) LIKE LOWER(${`%${search.trim()}%`})
         OR LOWER(name) LIKE LOWER(${`%${search.trim()}%`})
      ORDER BY name ASC
      LIMIT ${Math.min(limit || 5, 5)}
    `;
    return results;
  }

  async findByName(name: string): Promise<number | null> {
    if (!name) return null;
    const result = await this.prisma.stabilizers.findFirst({
      where: {
        name: { equals: name.trim(), mode: 'insensitive' }
      }
    });
    return result?.id || null;
  }

  async getTags(stabilizersIds: number[]): Promise<string[]> {
    const stabilizers = await this.prisma.stabilizers.findMany({
      where: { id: { in: stabilizersIds } },
      select: { 
        mountingStyle: true, 
        layoutSize: true, 
        material: true 
      },
    });

    const tags: Set<string> = new Set();

    stabilizers.forEach(stab => {
      // Mounting style tags
      if (stab.mountingStyle) tags.add(stab.mountingStyle);
      
      // Layout size tags
      if (stab.layoutSize && stab.layoutSize !== 'Universal') {
        tags.add(stab.layoutSize);
      }
      
      // Material tags
      if (stab.material) tags.add(stab.material);
    });

    return Array.from(tags);
  }
}
