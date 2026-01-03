import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page">
      <h2>Home Page</h2>
      <p>This is the home page component.</p>
      <p>Routing is configured to load this component at the '/home' route.</p>
    </div>
  `,
  styles: [`
    .page {
      padding: 20px;
      text-align: center;
    }
    h2 {
      color: #007bff;
    }
  `]
})
export class HomeComponent {
}

