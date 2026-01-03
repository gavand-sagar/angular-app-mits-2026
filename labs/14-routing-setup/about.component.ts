import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page">
      <h2>About Page</h2>
      <p>This is the about page component.</p>
      <p>Routing is configured to load this component at the '/about' route.</p>
    </div>
  `,
  styles: [`
    .page {
      padding: 20px;
      text-align: center;
    }
    h2 {
      color: #28a745;
    }
  `]
})
export class AboutComponent {
}

