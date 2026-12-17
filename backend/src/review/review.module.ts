import { Module } from '@nestjs/common';
import { ReviewService } from './review.service';
import { ReviewController } from './review.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Review } from './entities/review.entity';
import { User } from 'src/user/entities/user.entity';
import { Apartman } from 'src/apartman/entities/apartman.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Review, User, Apartman])],
  controllers: [ReviewController],
  providers: [ReviewService],
})
export class ReviewModule {}
