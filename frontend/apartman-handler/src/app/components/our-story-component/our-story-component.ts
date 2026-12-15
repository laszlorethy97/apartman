import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { sendReviewDto } from '../../DTO/reviewDto/sendRewiewDto';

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

  reviewForm= new FormGroup({
    point: new FormControl(0, {nonNullable: true, validators: [Validators.min(1)]}),
    text: new FormControl('', {nonNullable: true, validators: [Validators.required]})
  });

  constructor(private readonly router: Router){}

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
    this.showReviewError = false;
    this.showReviewSuccess = true;
    const review: sendReviewDto = this.reviewForm.getRawValue();
  }


  reviews: {text: string, point: number, name: string}[] = [{text:"annyira szuper volt asd asd asd as d das sad asd asd asd as d s asd asd asd a sd sad sda dsdsadadsa da dsa ddasdasdasdas asdasdsadsadsadasddadas ad s asd dsa ads ad  adsdasdsadas aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa asdsad sa d as d sa d sa d asd as d as d sa d sa d sad ds a da  das d  asddddddddddd adddddddddddddd sssssssssssss wwwwwwwwwwwwwwwwww fggggggggggggggggg sde  ewwer ewr we r dsf dsf  asdasddsaad ", point: 3, name: 'teszt elek'},{text:'nagyon jo volt', point: 5, name: 'Rethy lacika'}, {text:'nem teteszett', point: 2, name: 'almaspite1'}, {text:'jovunkmajd maskor is alig varom hogy ujra lassam ezt a helyet el sem hiszem, andi olyan kedves volt, es a gyerekek is , a hely is szenzaciosnak igerkezett, kerlek had foglaljak meg legyen szabad hely, ashdgh,asd asd sad asd asd sda d as ads asd ads asd  das das ad ads ads d as ads ads asd asd sda sda ds asd  asd dsa sda dsa', point: 5, name: 'Halas Beata'}]
}
