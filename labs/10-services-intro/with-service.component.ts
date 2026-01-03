import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExampleService } from './example.service';

@Component({
  selector: 'app-with-service',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './with-service.component.html',
  styleUrl: './with-service.component.css'
})
export class WithServiceComponent {
  // Component only handles UI state
  isVisible = signal(true);
  
  // Service is injected - business logic is separated
  constructor(private dataService: ExampleService) {
    // Load initial data
    this.dataService.addItem('Item 1');
    this.dataService.addItem('Item 2');
    this.dataService.addItem('Item 3');
  }
  
  // Component delegates to service
  addItem(item: string) {
    this.dataService.addItem(item);
  }
  
  getItems() {
    return this.dataService.getItems();
  }
  
  // Component only handles UI logic
  toggleVisibility() {
    this.isVisible.set(!this.isVisible());
  }
}

