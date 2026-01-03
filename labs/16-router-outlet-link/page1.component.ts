import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-page1',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page">
      <h2>Page 1</h2>
      <p>This is Page 1 content.</p>
      <p>Navigated using RouterLink.</p>
    </div>
  `,
  styles: [`
    .page {
      padding: 20px;
      background-color: #e3f2fd;
      border-radius: 8px;
    }
    h2 {
      color: #1976d2;
    }
  `]
})
export class Page1Component {
}

