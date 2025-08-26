import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NewsService {
  constructor(private prisma: PrismaService) {}

  async findAll(userId?: number) {
    const newsItems = await this.prisma.newsItem.findMany({
      select: {
        id: true,
        title: true,
        link: true,
        createdDate: true,
        productType: true,
        description: true,
        price: true,
        groupBuyStartDate: true,
        details: true
      },
      orderBy: { createdDate: 'desc' }
    });

    return newsItems;
  }

  async getScores(userId?: number) {
    const newsItems = await this.prisma.newsItem.findMany({
      select: {
        id: true,
        createdDate: true
      }
    });

    const scores = {};
    newsItems.forEach(item => {
      scores[item.id] = {
        createdDate: item.createdDate
      };
    });

    return scores;
  }

  async findOne(id: number) {
    return await this.prisma.newsItem.findUnique({
      where: { id },
      select: {
        id: true,
        title: true,
        link: true,
        createdDate: true,
        productType: true,
        description: true,
        price: true,
        groupBuyStartDate: true,
        details: true
      }
    });
  }
}