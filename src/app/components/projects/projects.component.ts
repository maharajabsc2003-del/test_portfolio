import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  projects = [
    {
      title: 'Job Portal',
      desc: 'A full-stack web application for job posting, user authentication and application tracking using the MERN Stack.',
      icon: 'fa-solid fa-briefcase',
      tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js']
    },
    {
      title: 'E-Commerce Website',
      desc: 'A full-stack e-commerce app with user authentication, product listing, cart management and order checkout.',
      icon: 'fa-solid fa-cart-shopping',
      tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js']
    },
    {
      title: 'Smart Recipe Finder',
      desc: 'A React-based application for searching and viewing recipes dynamically.',
      icon: 'fa-solid fa-utensils',
      tags: ['React', 'JavaScript', 'REST API']
    }
  ];
}
