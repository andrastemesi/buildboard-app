import { 
  Controller, 
  Get, 
  Post, 
  Delete, 
  Param, 
  Body, 
  ParseIntPipe, 
  UseGuards,
  Request,
  NotFoundException,
  HttpCode,
  HttpStatus
} from '@nestjs/common';
import { VendorsService } from './vendors.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { OptionalJwtAuthGuard } from '../auth/optional-jwt-auth.guard';

@Controller('vendors')
export class VendorsController {
  constructor(private readonly vendorsService: VendorsService) {}

  @Get()
  @UseGuards(OptionalJwtAuthGuard)
  async findAll(@Request() req) {
    const userId = req.user?.userId;
    const vendors = await this.vendorsService.findAll(userId);
    return { vendors };
  }

  @Get('scores')
  @UseGuards(OptionalJwtAuthGuard)
  async getScores(@Request() req) {
    const userId = req.user?.userId;
    const scores = await this.vendorsService.getScores(userId);
    return { scores };
  }

  @Post(':id/review')
  @UseGuards(JwtAuthGuard)
  async createReview(
    @Param('id', ParseIntPipe) vendorId: number,
    @Request() req,
    @Body() createReviewDto: CreateReviewDto,
  ) {
    const userId = req.user.userId;

    // Check if vendor exists
    const vendor = await this.vendorsService.findOne(vendorId);
    if (!vendor) {
      throw new NotFoundException('Vendor not found');
    }

    const updatedVendor = await this.vendorsService.createOrUpdateReview(
      vendorId,
      userId,
      createReviewDto,
    );

    return { vendor: updatedVendor };
  }

  @Delete(':id/review')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard)
  async deleteReview(
    @Param('id', ParseIntPipe) vendorId: number,
    @Request() req,
  ) {
    const userId = req.user.userId;

    // Check if vendor exists
    const vendor = await this.vendorsService.findOne(vendorId);
    if (!vendor) {
      throw new NotFoundException('Vendor not found');
    }

    const result = await this.vendorsService.deleteReview(vendorId, userId);
    if (!result) {
      throw new NotFoundException('Review not found');
    }

    return { vendor: result };
  }
}