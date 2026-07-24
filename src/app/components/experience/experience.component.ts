import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent {
  points = [
    'Hands-on experience developing web applications using React.js and building backend APIs.',
    'Skilled in integrating frontend with backend services using RESTful APIs.',
    'Familiar with managing application flow, API communication and developing responsive, user-friendly interfaces.'
  ];
}
