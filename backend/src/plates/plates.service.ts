import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CreatePlateDto {
  name: string;
  brand: string;
  formFactor: string;
  mountingStyle: string;
  materialsAvailable: string;
  layoutSupport: string;
  stabilizerType: string;
}

@Injectable()
export class PlatesService {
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
      FROM "Plate" 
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
    const result = await this.prisma.plate.findFirst({
      where: {
        name: { equals: name.trim(), mode: 'insensitive' }
      }
    });
    return result?.id || null;
  }

  async getTags(plateIds: number[]): Promise<string[]> {
    const plates = await this.prisma.plate.findMany({
      where: { id: { in: plateIds } },
      select: { 
        formFactor: true, 
        mountingStyle: true, 
        materialsAvailable: true,
        stabilizerType: true 
      },
    });

    const tags: Set<string> = new Set();

    plates.forEach(plate => {
      // Form factor tags
      if (plate.formFactor) tags.add(plate.formFactor);
      
      // Mounting style tags
      if (plate.mountingStyle) tags.add(plate.mountingStyle);
      
      // Material tags - parse JSON array
      if (plate.materialsAvailable) {
        try {
          const materials = JSON.parse(plate.materialsAvailable);
          materials.forEach((material: string) => tags.add(material));
        } catch (e) {
          // If not JSON, treat as single material
          tags.add(plate.materialsAvailable);
        }
      }
    });

    return Array.from(tags);
  }
}
