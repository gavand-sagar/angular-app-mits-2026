import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-simple-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './simple-form.component.html',
  styleUrl: './simple-form.component.css'
})
export class SimpleFormComponent {
  name = '';
  email = '';
  country = '';
  newsletter = false;
  gender = '';
  birthdate = '';

  onSubmit() {
    const formData = {
      name: this.name,
      email: this.email,
      country: this.country,
      newsletter: this.newsletter,
      gender: this.gender,
      birthdate: this.birthdate
    };
    console.log('Form submitted:', formData);
    alert(`Form submitted!\nName: ${this.name}\nEmail: ${this.email}\nCountry: ${this.country}\nNewsletter: ${this.newsletter ? 'Yes' : 'No'}\nGender: ${this.gender}\nBirthdate: ${this.birthdate}`);
  }
}

