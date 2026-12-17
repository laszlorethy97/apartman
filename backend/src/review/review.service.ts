import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Review } from './entities/review.entity';
import { Repository } from 'typeorm';
import { GetReviewDto } from './dto/get-review.dto';
import { CreateReviewDto } from './dto/create-review.dto';
import { User } from 'src/user/entities/user.entity';
import { Apartman } from 'src/apartman/entities/apartman.entity';

@Injectable()
export class ReviewService {

  constructor(
    @InjectRepository(Review)
    private readonly reviewRepository: Repository<Review>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Apartman)
    private readonly apartmenRepository: Repository<Apartman>
  ){}

  async findAll(): Promise<GetReviewDto[]> {
    const reviews = await this.reviewRepository.find({relations: {user: true}, order: {id: 'DESC'}});
    const dto: GetReviewDto[] = reviews.map((x) => {return {point: x.point, text: x.text, userName: x.user.userName}});
    return dto;
  }

  async create(dto: CreateReviewDto, userId: number){
    const user = await this.userRepository.findOneBy({id: userId});
    if(!user) throw new NotFoundException('The user not found');
    const apartman = await this.apartmenRepository.findOneBy({id: 1});
    if(!apartman) throw new NotFoundException('The apartman not found');
    const review = await this.reviewRepository.create({point: dto.point, text: dto.text, user: user, apartman: apartman});
    return await this.reviewRepository.save(review);
  }
}
