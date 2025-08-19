import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CreateKeycapsDto {
  name: string;
  brand: string;
  profile: string;
  material: string;
  legendMethod: string;
  isBacklit: boolean;
  stemStyle: string;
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
      select: { 
        profile: true, 
        material: true, 
        legendMethod: true,
        isBacklit: true,
        stemStyle: true 
      },
    });

    const tags: Set<string> = new Set();

    keycaps.forEach(keycap => {
      // Profile tags
      if (keycap.profile) tags.add(`${keycap.profile} Profile`);
      
      // Material tags
      if (keycap.material) tags.add(keycap.material);
      
      // Legend method tags
      if (keycap.legendMethod) tags.add(keycap.legendMethod);
      
      // Backlit tags
      if (keycap.isBacklit) {
        tags.add('Shine-through');
      }
      
      // Stem style tags
      if (keycap.stemStyle && keycap.stemStyle !== 'Cherry MX') {
        tags.add(keycap.stemStyle);
      }
    });

    return Array.from(tags);
  }
}
