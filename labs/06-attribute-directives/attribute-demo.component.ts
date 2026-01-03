import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-attribute-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './attribute-demo.component.html',
  styleUrl: './attribute-demo.component.css'
})
export class AttributeDemoComponent {
  // Properties for ngStyle
  textColor = signal('blue');
  fontSize = signal(16);
  backgroundColor = signal('#f0f0f0');
  isBold = signal(false);
  
  // Properties for ngClass
  isActive = signal(false);
  isDisabled = signal(false);
  isHighlighted = signal(false);
  userRole = signal('user');
  
  // Dynamic style object
  get dynamicStyles() {
    return {
      'color': this.textColor(),
      'font-size.px': this.fontSize(),
      'background-color': this.backgroundColor(),
      'font-weight': this.isBold() ? 'bold' : 'normal',
      'padding': '10px',
      'border-radius': '5px'
    };
  }
  
  // Dynamic class object
  get dynamicClasses() {
    return {
      'active': this.isActive(),
      'disabled': this.isDisabled(),
      'highlighted': this.isHighlighted(),
      'admin': this.userRole() === 'admin',
      'user': this.userRole() === 'user',
      'guest': this.userRole() === 'guest'
    };
  }
  
  // Methods
  toggleBold() {
    this.isBold.set(!this.isBold());
  }
  
  changeColor(color: string) {
    this.textColor.set(color);
  }
  
  increaseFont() {
    this.fontSize.set(this.fontSize() + 2);
  }
  
  decreaseFont() {
    this.fontSize.set(Math.max(10, this.fontSize() - 2));
  }
  
  toggleActive() {
    this.isActive.set(!this.isActive());
  }
  
  toggleDisabled() {
    this.isDisabled.set(!this.isDisabled());
  }
  
  toggleHighlighted() {
    this.isHighlighted.set(!this.isHighlighted());
  }
  
  setRole(role: string) {
    this.userRole.set(role);
  }
}

