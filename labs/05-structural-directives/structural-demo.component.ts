import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-structural-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './structural-demo.component.html',
  styleUrl: './structural-demo.component.css'
})
export class StructuralDemoComponent {
  // Properties for *ngIf
  isLoggedIn = signal(true);
  hasPermission = signal(false);
  showDetails = signal(true);
  userRole = signal('admin');
  
  // Properties for *ngFor
  items = signal([
    { id: 1, name: 'Apple', price: 1.99 },
    { id: 2, name: 'Banana', price: 0.99 },
    { id: 3, name: 'Orange', price: 2.49 },
    { id: 4, name: 'Grape', price: 3.99 }
  ]);
  
  users = signal([
    { id: 1, name: 'John Doe', email: 'john@example.com', active: true },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', active: false },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', active: true }
  ]);
  
  emptyList: any[] = [];
  
  // Methods
  toggleLogin() {
    this.isLoggedIn.set(!this.isLoggedIn());
  }
  
  togglePermission() {
    this.hasPermission.set(!this.hasPermission());
  }
  
  toggleDetails() {
    this.showDetails.set(!this.showDetails());
  }
  
  addItem() {
    const newId = this.items().length + 1;
    this.items.set([
      ...this.items(),
      { id: newId, name: `Item ${newId}`, price: Math.random() * 10 }
    ]);
  }
  
  removeItem(id: number) {
    this.items.set(this.items().filter(item => item.id !== id));
  }
  
  getActiveUsers() {
    return this.users().filter(user => user.active);
  }
  
  trackByItemId(index: number, item: any): number {
    return item.id;
  }
}

