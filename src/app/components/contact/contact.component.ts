import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  form: FormGroup;
  submitted = false;

  contactInfo = [
    { icon: 'fa-regular fa-envelope', label: 'maharajabsc2003@gmail.com', href: 'mailto:maharajabsc2003@gmail.com' },
    { icon: 'fa-solid fa-phone', label: '+91 99528 43976', href: 'tel:+919952843976' },
    { icon: 'fa-brands fa-github', label: 'maharajabsc2003-del', href: 'https://github.com/maharajabsc2003-del' },
    { icon: 'fa-brands fa-linkedin', label: 'maharaja-m', href: 'https://linkedin.com/in/maharaja-m-a03600291' }
  ];

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { name, email, message } = this.form.value;
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:maharajabsc2003@gmail.com?subject=${subject}&body=${body}`;
    this.submitted = true;
    this.form.reset();
  }
}
