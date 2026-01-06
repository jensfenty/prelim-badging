import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Fixes *ngIf and *ngFor errors
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-partners',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive], // Added CommonModule here
  templateUrl: './partners.html',
  styleUrl: './partners.css'
})
export class PartnersComponent {
  title = 'Strategic Partners';

  partners = [
    { name: 'Microsoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/960px-Microsoft_logo.svg.png', level: 'Platinum', website: 'https://www.microsoft.com', active: true },
    { name: 'Apple, Inc.', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg', level: 'Gold', website: 'https://www.apple.com', active: true },
    { name: 'Amazon', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg', level: 'Silver', website: 'https://www.amazon.com', active: true },
    { name: 'Google, Inc.', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg', level: 'Bronze', website: 'https://www.google.com', active: true }
  ];
}
