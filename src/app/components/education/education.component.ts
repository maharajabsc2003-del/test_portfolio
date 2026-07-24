import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './education.component.html',
  styleUrl: './education.component.scss'
})
export class EducationComponent {
  timeline = [
    {
      degree: 'Master of Computer Application (MCA)',
      school: 'Kamaraj College Autonomous, Thoothukudi (Manonmaniam Sundaranar University)',
      year: '2026',
      score: null
    },
    {
      degree: 'Bachelor of Computer Science (BSc)',
      school: 'Kamaraj College Autonomous, Thoothukudi (Manonmaniam Sundaranar University)',
      year: '2024',
      score: 'CGPA 8.32'
    },
    {
      degree: 'Higher Secondary (HSC)',
      school: 'Caldwell Higher Secondary School, Thoothukudi',
      year: '2021',
      score: '87%'
    },
    {
      degree: 'SSLC',
      school: 'St. Mary\'s Matriculation School, Vembar',
      year: '2019',
      score: '82%'
    }
  ];
}
