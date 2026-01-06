
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class AboutComponent {
  title = 'About the Organization';
  heroText = 'Learn how the team and committee leadership are shaping the world of conferences.';

  onGiftClick() {
    alert('Thank you! Your FREE Research Guide has been sent to your email.');
  }
}
