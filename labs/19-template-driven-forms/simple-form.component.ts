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

  onSubmit() {
    console.log('Form submitted:', { name: this.name, email: this.email });
    alert(`Form submitted!\nName: ${this.name}\nEmail: ${this.email}`);
  }
}

