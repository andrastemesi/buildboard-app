import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CreatePcbDto {
  name: string;
  brand: string;
  layoutSize: string;
  layoutStandard: string;
  layoutSupport: string;
  switchPins: string;
  encoderSupport: boolean;
  firmware: string;
  hotswap?: boolean;
  wirelessSupport?: boolean;
  rgbSupport?: boolean;
}

@Injectable()
export class PcbsService {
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
      FROM "Pcb" 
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
    const result = await this.prisma.pcb.findFirst({
      where: {
        name: { equals: name.trim(), mode: 'insensitive' }
      }
    });
    return result?.id || null;
  }

  async getTags(pcbIds: number[]): Promise<string[]> {
    const pcbs = await this.prisma.pcb.findMany({
      where: { id: { in: pcbIds } },
      select: { 
        layoutSize: true, 
        layoutStandard: true, 
        firmware: true, 
        hotswap: true, 
        wirelessSupport: true, 
        rgbSupport: true,
        encoderSupport: true 
      },
    });

    const tags: Set<string> = new Set();

    pcbs.forEach(pcb => {
      // Layout size tags
      if (pcb.layoutSize) tags.add(pcb.layoutSize);
      
      // Layout standard tags
      if (pcb.layoutStandard) tags.add(`${pcb.layoutStandard} Layout`);
      
      // Firmware tags
      if (pcb.firmware) tags.add(`${pcb.firmware} Compatible`);
      
      // Feature tags
      if (pcb.hotswap) tags.add('Hotswap');
      else tags.add('Soldered');
      
      if (pcb.wirelessSupport) tags.add('Bluetooth / Wireless');
      
      if (pcb.rgbSupport) tags.add('Per-Key RGB');
      
      if (pcb.encoderSupport) tags.add('Rotary Knob / Encoder');
    });

    return Array.from(tags);
  }
}
