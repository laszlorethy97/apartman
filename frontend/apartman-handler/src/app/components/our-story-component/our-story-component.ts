import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-our-story-component',
  imports: [],
  templateUrl: './our-story-component.html',
  styleUrl: './our-story-component.scss',
})
export class OurStoryComponent {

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
}
