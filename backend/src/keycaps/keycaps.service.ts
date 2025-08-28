import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CreateKeycapsDto {
  name: string;
  brand: string;
  tags: string[];
}

@Injectable()
export class KeycapsService {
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
      FROM "Keycaps" 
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
    const result = await this.prisma.keycaps.findFirst({
      where: {
        name: { equals: name.trim(), mode: 'insensitive' }
      }
    });
    return result?.id || null;
  }

  async getTags(keycapsIds: number[]): Promise<string[]> {
    const keycaps = await this.prisma.keycaps.findMany({
      where: { id: { in: keycapsIds } },
      select: { tags: true },
    });

    const allTags: Set<string> = new Set();

    keycaps.forEach(keycap => {
      // Add all tags from the component
      keycap.tags.forEach(tag => allTags.add(tag));
    });

    return Array.from(allTags);
  }
}
