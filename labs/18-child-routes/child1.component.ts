import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-child1',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="child-content">
      <h3>Child 1 Component</h3>
      <p>This is the first child route content.</p>
      <p>Route: /parent/child1</p>
    </div>
  `,
  styles: [`
    .child-content {
      padding: 15px;
      background-color: #d4edda;
      border: 2px solid #28a745;
      border-radius: 5px;
    }
    h3 {
      color: #155724;
      margin-top: 0;
    }
  `]
})
export class Child1Component {
}

