import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './certifications.component.html',
  styleUrl: './certifications.component.scss'
})
export class CertificationsComponent {
  certs = [
    {
      title: 'MERN Stack Development',
      desc: 'Completed MERN Stack course and developed responsive web applications with REST APIs.',
      icon: 'fa-solid fa-certificate'
    },
    {
      title: 'National Service Scheme (NSS)',
      desc: 'Participated in community service and social development programs, 2022.',
      icon: 'fa-solid fa-hands-holding-circle'
    }
  ];
}
