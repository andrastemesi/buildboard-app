import { 
  Controller, 
  Get, 
  UseGuards,
  Request
} from '@nestjs/common';
import { NewsService } from './news.service';
import { OptionalJwtAuthGuard } from '../auth/optional-jwt-auth.guard';

@Controller('news')
export class NewsController {
  constructor(private readonly newsService: NewsService) {}

  @Get()
  @UseGuards(OptionalJwtAuthGuard)
  async findAll(@Request() req) {
    const userId = req.user?.userId;
    const news = await this.newsService.findAll(userId);
    return { news };
  }

  @Get('scores')
  @UseGuards(OptionalJwtAuthGuard)
  async getScores(@Request() req) {
    const userId = req.user?.userId;
    const scores = await this.newsService.getScores(userId);
    return { scores };
  }
}