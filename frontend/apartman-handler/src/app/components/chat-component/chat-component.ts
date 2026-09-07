import { Component } from '@angular/core';
import { Message } from './message-interface';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-chat-component',
  imports: [FormsModule, CommonModule],
  templateUrl: './chat-component.html',
  styleUrl: './chat-component.scss',
})
export class ChatComponent {

  messages: Message[] = [{text: 'hali', isRobot: true}];
  inputText: string = '';

  constructor(private readonly router: Router){}

  navigateOurstory(){
    this.router.navigate(['our-story']);
  }

  navigateBooking(){
    this.router.navigate(['booking']);
  }

  navigateEditData(){
    this.router.navigate(['edit-data']);
  }

  sendMessage(){
    const trimText = this.inputText.trim();
    if(trimText != ''){
      const message: Message = {text: trimText, isRobot: false};
      this.inputText = '';
      this.messages.push(message);
    }
  }
}
