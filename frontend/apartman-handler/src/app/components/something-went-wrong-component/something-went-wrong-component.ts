import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-something-went-wrong-component',
  imports: [],
  templateUrl: './something-went-wrong-component.html',
  styleUrl: './something-went-wrong-component.scss',
})
export class SomethingWentWrongComponent {

  constructor(
    private readonly router: Router
  ){}

   navigateOurStory(){
    this.router.navigate(['our-story']);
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
}
