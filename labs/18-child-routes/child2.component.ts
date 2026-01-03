import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-child2',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="child-content">
      <h3>Child 2 Component</h3>
      <p>This is the second child route content.</p>
      <p>Route: /parent/child2</p>
    </div>
  `,
  styles: [`
    .child-content {
      padding: 15px;
      background-color: #fff3cd;
      border: 2px solid #ffc107;
      border-radius: 5px;
    }
    h3 {
      color: #856404;
      margin-top: 0;
    }
  `]
})
export class Child2Component {
}

