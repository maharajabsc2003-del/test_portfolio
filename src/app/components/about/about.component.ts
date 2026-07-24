import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  stats = [
    { label: 'Internship', value: '4 Months', icon: 'fa-solid fa-briefcase' },
    { label: 'Projects Built', value: '3+', icon: 'fa-solid fa-diagram-project' },
    { label: 'CGPA (UG)', value: '8.32', icon: 'fa-solid fa-graduation-cap' },
    { label: 'Core Stack', value: 'MERN', icon: 'fa-solid fa-layer-group' }
  ];
}
