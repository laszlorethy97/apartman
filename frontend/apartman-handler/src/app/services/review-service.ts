import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GetReviewDto } from '../DTO/reviewDto/getReviewDto';
import { SendReviewDto } from '../DTO/reviewDto/sendRewiewDto';

@Injectable({
  providedIn: 'root',
})
export class ReviewService {
  constructor(private readonly httpClient: HttpClient){}

  loadPosts(){
    return this.httpClient.get<GetReviewDto[]>('/api/review/list');
  }

  create(dto: SendReviewDto){
    return this.httpClient.post<SendReviewDto>('/api/review/create', dto);
  }
}
