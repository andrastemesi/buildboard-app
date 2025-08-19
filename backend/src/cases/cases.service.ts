import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CreateCaseDto {
  name: string;
  brand: string;
  layoutSize: string;
  mountingStyle: string;
  caseMaterial: string;
  caseFinish?: string;
}

@Injectable()
export class CasesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll({
    search,
    limit = 5,
  }: {
    search: string;
    limit?: number;
  }) {
    // Use raw SQL for concatenated search to handle "Design Su" -> "Mode Design Sunny Switch"
    const results = await this.prisma.$queryRaw`
      SELECT id, brand, name 
      FROM "Case" 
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
    const result = await this.prisma.case.findFirst({
      where: {
        name: { equals: name.trim(), mode: 'insensitive' }
      }
    });
    return result?.id || null;
  }

  async getTags(caseIds: number[]): Promise<string[]> {
    const cases = await this.prisma.case.findMany({
      where: { id: { in: caseIds } },
      select: { layoutSize: true, mountingStyle: true, caseMaterial: true, caseFinish: true },
    });

    const tags: Set<string> = new Set();

    cases.forEach(caseItem => {
      // Layout size tags
      if (caseItem.layoutSize) tags.add(caseItem.layoutSize);
      
      // Mounting style tags
      if (caseItem.mountingStyle) tags.add(caseItem.mountingStyle);
      
      // Material tags
      if (caseItem.caseMaterial) tags.add(caseItem.caseMaterial);
      
      // Finish tags
      if (caseItem.caseFinish) tags.add(caseItem.caseFinish);
    });

    return Array.from(tags);
  }
}
