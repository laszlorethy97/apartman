import { Controller, Get, Post, Body, Request, UseGuards } from '@nestjs/common';
import { ReviewService } from './review.service';
import { GetReviewDto } from './dto/get-review.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { CreateReviewDto } from './dto/create-review.dto';

@Controller('review')
export class ReviewController {
  constructor(private readonly reviewService: ReviewService) {}

  @UseGuards(JwtAuthGuard)
  @Get('list')
  async findAll(): Promise<GetReviewDto[]>{
    return await this.reviewService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Post('create')
  async create(@Request() req: any, @Body() dto: CreateReviewDto){
    return await this.reviewService.create(dto, req.user.id);
  }
}
