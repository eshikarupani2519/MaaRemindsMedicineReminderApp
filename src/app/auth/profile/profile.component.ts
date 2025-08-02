import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {
  constructor(private router: Router) {

  }
  name: string = 'Tisha';        
  email: string = 'tisha@example.com';
  age: number = 20;

  

  feedbackName: string = '';
  feedback: string = '';
  rating: number = 0;

  setRating(star: number): void {
    this.rating = star;
  }

  submitFeedback(): void {
    const feedbackEntry = {
      name: this.feedbackName,
      feedback: this.feedback,
      rating: this.rating,
      time: new Date().toLocaleString()
    };

    const existing = JSON.parse(localStorage.getItem('turfFeedbacks') || '[]');
    existing.push(feedbackEntry);
    localStorage.setItem('turfFeedbacks', JSON.stringify(existing));

    alert(`Thank you, ${this.feedbackName}! Feedback saved ✅`);

    this.feedbackName = '';
    this.feedback = '';
    this.rating = 0;
  }

}
