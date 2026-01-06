import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common'; // Important for *ngFor

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  title = 'Research Conferences';
  subtitle = 'Join our online events this 2026!';
  cta = 'Early-Bird Registration';


  conferences = [
    {
      country: 'France',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34',
      description: 'Architecture and Fine Arts'
    },
    {
      country: 'Seoul',
      image:  'https://images.unsplash.com/photo-1501594907352-04cda38ebc29',
      description: 'Humanities and Arts'
    },
    {
      country: 'San Francisco',
      image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29',
      description: 'Science and Technology'
    },
    {
      country: 'Boston',
      image: 'https://images.unsplash.com/photo-1501973801540-537f08ccae7b',
      description: 'Engineering and Tech'
    }
  ];
}
