import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, NotFoundException, Query } from '@nestjs/common';
import { BuildsService } from './builds.service';
import { CreateBuildDto } from './dto/create-build.dto';
import { UpdateBuildDto } from './dto/update-build.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { OptionalJwtAuthGuard } from '../auth/optional-jwt-auth.guard';
import { ORGANIZED_TAGS } from '../shared/constants/build-tags';

@Controller('builds')
export class BuildsController {
  constructor(private readonly buildsService: BuildsService) {}

  @UseGuards(OptionalJwtAuthGuard)
  @Get('gallery')
  getGallery(
    @Request() req,
    @Query('sort') sort: string = 'newest',
    @Query('limit') limit: string = '10',
    @Query('cursor') cursor?: string
  ) {
    const userId = req.user?.userId;
    const limitNum = parseInt(limit) || 10;
    
    // Validate sort parameter
    const validSorts = ['newest', 'top', 'trending'];
    const sortBy = validSorts.includes(sort) ? sort : 'newest';
    
    return this.buildsService.findAllPublic(userId, sortBy, limitNum, cursor);
  }

  @Get('tags')
  getTags() {
    return {
      organizedTags: ORGANIZED_TAGS,
      categories: Object.keys(ORGANIZED_TAGS),
      allTags: Object.values(ORGANIZED_TAGS).flat()
    };
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() createBuildDto: CreateBuildDto, @Request() req) {
    const userId = req.user.userId;
    return this.buildsService.create(createBuildDto, userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  findAll(@Request() req) {
    const userId = req.user.userId;
    return this.buildsService.findAll(userId);
  }

  @UseGuards(OptionalJwtAuthGuard)
  @Get(':id')
  async findOne(@Param('id') id: string, @Request() req) {
    const userId = req.user?.userId;
    const build = await this.buildsService.findOne(+id, userId);
    if (!build) {
      throw new NotFoundException('Build not found');
    }
    return build;
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateBuildDto: UpdateBuildDto, @Request() req) {
    const userId = req.user.userId;
    return this.buildsService.update(+id, userId, updateBuildDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async remove(@Param('id') id: string, @Request() req) {
    const userId = req.user.userId;
    try {
        const result = await this.buildsService.remove(+id, userId);
        return result;
    } catch (error) {
        if (error instanceof NotFoundException) {
            throw new NotFoundException('Build not found or you do not have permission to delete it');
        }
        throw error;
    }
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/vote')
  async toggleVote(@Param('id') id: string, @Request() req) {
    const userId = req.user.userId;
    return this.buildsService.toggleVote(+id, userId);
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/report')
  async reportBuild(@Param('id') id: string, @Request() req) {
    const userId = req.user.userId;
    return this.buildsService.reportBuild(+id, userId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('suggested-tags')
  async getSuggestedTags(@Body() components: any, @Request() req) {
    return this.buildsService.getSuggestedTags(components);
  }
}
