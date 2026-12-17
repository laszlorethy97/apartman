import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SendReviewDto } from '../../DTO/reviewDto/sendRewiewDto';
import { ReviewService } from '../../services/review-service';
import { GetReviewDto } from '../../DTO/reviewDto/getReviewDto';

@Component({
  selector: 'app-our-story-component',
  imports: [ReactiveFormsModule],
  templateUrl: './our-story-component.html',
  styleUrl: './our-story-component.scss',
})
export class OurStoryComponent {

  stars: number[] = [1, 2, 3, 4, 5];
  selectedRating: number = 0;
  showReviewError = false;
  showReviewSuccess = false;
  reviews = signal<GetReviewDto[]>([]);
  review = signal<SendReviewDto | undefined>(undefined);

  reviewForm= new FormGroup({
    point: new FormControl(0, {nonNullable: true, validators: [Validators.min(1)]}),
    text: new FormControl('', {nonNullable: true, validators: [Validators.required]})
  });

  constructor(
    private readonly router: Router,
    private readonly reviewService: ReviewService
  ){}

  ngOnInit(){
    this.getReviews();
  }

  navigateBooking(){
    this.router.navigate(['booking']);
  }

  navigateAIChat(){
    this.router.navigate(['chat']);
  }

  navigateEditData(){
    this.router.navigate(['edit-data']);
  }

  getStars(count: number): number[]{
    return Array.from({ length: count }, (_, index) => index + 1);
  }

  selectRating(rating: number){
    this.reviewForm.controls.point.setValue(rating);
  }

  sendReview(){
    if (this.reviewForm.invalid) {
      this.reviewForm.markAllAsTouched();
      this.showReviewError = true;
      this.showReviewSuccess = false;
      return;
    }
    this.createReview(this.reviewForm.getRawValue())
  }

  getReviews(){
    this.reviewService.loadPosts().subscribe({
      next: (reviews) =>{
        this.reviews.set(reviews);
      },
      error: (err) =>{
        console.error(err);
      }
    });
  }

  createReview(dto: SendReviewDto){
    this.reviewService.create(dto).subscribe({
      next: () => {
        this.showReviewSuccess = true;
        this.showReviewError = false;
        this.getReviews();
        this.reviewForm.reset();
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}
