import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-binding-demo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './binding-demo.component.html',
  styleUrl: './binding-demo.component.css'
})
export class BindingDemoComponent {
  // Properties for interpolation
  title = 'Data Binding Demo';
  userName = 'John Doe';
  currentDate = new Date();
  
  // Properties for property binding
  imageUrl = 'https://via.placeholder.com/150';
  isDisabled = false;
  buttonColor = 'blue';
  
  // Properties for event binding
  clickCount = 0;
  message = '';
  
  // Properties for two-way binding
  twoWayValue = signal('');
  email = signal('');
  
  // Methods for event binding
  onButtonClick() {
    this.clickCount++;
    this.message = `Button clicked ${this.clickCount} time(s)!`;
  }
  
  onInputChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.message = `Input changed to: ${target.value}`;
  }
  
  onMouseEnter() {
    this.message = 'Mouse entered the div!';
  }
  
  onMouseLeave() {
    this.message = 'Mouse left the div!';
  }
  
  toggleDisabled() {
    this.isDisabled = !this.isDisabled;
  }
  
  // Computed property for interpolation
  get fullName(): string {
    return `${this.userName} - ${this.title}`;
  }
  
  // Method call in interpolation
  getGreeting(): string {
    return `Hello, ${this.userName}!`;
  }
}

