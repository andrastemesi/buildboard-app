import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CreateSwitchDto {
  name: string;
  brand: string;
  switchType: string;
  stemType: string;
  mountingType: string;
  factoryLubed: boolean;
  ledCompatibility: string;
}

@Injectable()
export class SwitchesService {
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
      FROM "Switches" 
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
    const result = await this.prisma.switches.findFirst({
      where: {
        name: { equals: name.trim(), mode: 'insensitive' }
      }
    });
    return result?.id || null;
  }

  async getTags(switchIds: number[]): Promise<string[]> {
    const switches = await this.prisma.switches.findMany({
      where: { id: { in: switchIds } },
      select: { 
        switchType: true, 
        stemType: true, 
        factoryLubed: true,
        ledCompatibility: true 
      },
    });

    const tags: Set<string> = new Set();

    switches.forEach(switchItem => {
      // Switch type tags
      if (switchItem.switchType) tags.add(switchItem.switchType);
      
      // Stem type tags
      if (switchItem.stemType) tags.add(switchItem.stemType);
      
      // Factory lubed tags
      if (switchItem.factoryLubed) {
        tags.add('Lubed');
      } else {
        tags.add('Stock');
      }
      
      // LED compatibility tags
      if (switchItem.ledCompatibility && switchItem.ledCompatibility !== 'None') {
        tags.add('RGB Compatible');
      }
    });

    return Array.from(tags);
  }
}
