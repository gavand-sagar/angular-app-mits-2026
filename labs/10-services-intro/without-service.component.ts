import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-without-service',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './without-service.component.html',
  styleUrl: './without-service.component.css'
})
export class WithoutServiceComponent {
  // Business logic mixed with component
  private items: string[] = [];
  
  // Data fetching logic in component
  loadData() {
    // Simulating API call
    this.items = ['Item 1', 'Item 2', 'Item 3'];
  }
  
  // Business logic in component
  addItem(item: string) {
    this.items.push(item);
  }
  
  getItems() {
    return this.items;
  }
  
  // Component also handles UI logic
  isVisible = signal(true);
  
  toggleVisibility() {
    this.isVisible.set(!this.isVisible());
  }
}

