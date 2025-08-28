import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CreateCaseDto {
  name: string;
  brand: string;
  tags: string[];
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
      select: { tags: true },
    });

    const allTags: Set<string> = new Set();

    cases.forEach(caseItem => {
      // Add all tags from the component
      caseItem.tags.forEach(tag => allTags.add(tag));
    });

    return Array.from(allTags);
  }
}
