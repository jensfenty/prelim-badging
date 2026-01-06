import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-join-us',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './join-us.html',
  styleUrl: './join-us.css'
})
export class JoinUsComponent {
  firstName = '';
  lastName = '';
  email = '';
  institution = '';

  onJoin() {
    if(!this.firstName || !this.email) {
      alert('Please fill in your details!');
      return;
    }
    alert(`Welcome to the network, ${this.firstName}! A confirmation email is on its way.`);
  }
}
