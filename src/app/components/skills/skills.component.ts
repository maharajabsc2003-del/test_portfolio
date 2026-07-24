import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  groups = [
    {
      title: 'Frameworks',
      icon: 'fa-solid fa-layer-group',
      items: ['MongoDB', 'Express.js', 'React.js', 'Node.js']
    },
    {
      title: 'Web Technologies',
      icon: 'fa-solid fa-code',
      items: ['HTML5', 'CSS3', 'JavaScript (ES6)', 'DOM Manipulation']
    },
    {
      title: 'Database',
      icon: 'fa-solid fa-database',
      items: ['SQL', 'MySQL', 'MongoDB']
    },
    {
      title: 'Tools',
      icon: 'fa-solid fa-screwdriver-wrench',
      items: ['VS Code', 'Git & GitHub', 'REST APIs', 'Postman']
    }
  ];
}
