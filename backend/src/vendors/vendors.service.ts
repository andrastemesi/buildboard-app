import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';

@Injectable()
export class VendorsService {
  constructor(private prisma: PrismaService) {}

  async findAll(userId?: number) {
    const vendors = await this.prisma.vendor.findMany({
      select: {
        id: true,
        name: true,
        website: true,
        location: true,
        description: true,
        averageRating: true,
        reviewCount: true,
        reviews: userId ? {
          where: { userId },
          select: { rating: true }
        } : false
      },
      orderBy: { name: 'asc' }
    });

    return vendors.map(vendor => ({
      ...vendor,
      userRating: vendor.reviews?.[0]?.rating || null,
      reviews: undefined // Remove reviews from response
    }));
  }

  async getScores(userId?: number) {
    const vendors = await this.prisma.vendor.findMany({
      select: {
        id: true,
        averageRating: true,
        reviewCount: true,
        reviews: userId ? {
          where: { userId },
          select: { rating: true }
        } : false
      }
    });

    const scores = {};
    vendors.forEach(vendor => {
      scores[vendor.id] = {
        averageRating: vendor.averageRating,
        reviewCount: vendor.reviewCount,
        userRating: vendor.reviews?.[0]?.rating || null
      };
    });

    return scores;
  }

  async createOrUpdateReview(vendorId: number, userId: number, createReviewDto: CreateReviewDto) {
    const { rating } = createReviewDto;

    // Use transaction to ensure consistency
    return await this.prisma.$transaction(async (tx) => {
      // Upsert the review
      await tx.review.upsert({
        where: {
          userId_vendorId: {
            userId,
            vendorId
          }
        },
        update: { rating },
        create: {
          rating,
          userId,
          vendorId
        }
      });

      // Recalculate vendor averages
      const reviewStats = await tx.review.aggregate({
        where: { vendorId },
        _avg: { rating: true },
        _count: { rating: true }
      });

      // Update vendor statistics
      const updatedVendor = await tx.vendor.update({
        where: { id: vendorId },
        data: {
          averageRating: reviewStats._avg.rating || 0,
          reviewCount: reviewStats._count.rating || 0
        },
        select: {
          id: true,
          averageRating: true,
          reviewCount: true
        }
      });

      return {
        ...updatedVendor,
        userRating: rating
      };
    });
  }

  async deleteReview(vendorId: number, userId: number) {
    // Use transaction to ensure consistency
    return await this.prisma.$transaction(async (tx) => {
      // Delete the review
      const deletedReview = await tx.review.deleteMany({
        where: {
          userId,
          vendorId
        }
      });

      if (deletedReview.count === 0) {
        return null; // No review to delete
      }

      // Recalculate vendor averages
      const reviewStats = await tx.review.aggregate({
        where: { vendorId },
        _avg: { rating: true },
        _count: { rating: true }
      });

      // Update vendor statistics
      const updatedVendor = await tx.vendor.update({
        where: { id: vendorId },
        data: {
          averageRating: reviewStats._avg.rating || 0,
          reviewCount: reviewStats._count.rating || 0
        },
        select: {
          id: true,
          averageRating: true,
          reviewCount: true
        }
      });

      return {
        ...updatedVendor,
        userRating: null
      };
    });
  }

  async findOne(id: number) {
    return await this.prisma.vendor.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        website: true,
        location: true,
        description: true,
        averageRating: true,
        reviewCount: true
      }
    });
  }
}