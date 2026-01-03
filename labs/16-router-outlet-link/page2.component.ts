import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-page2',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page">
      <h2>Page 2</h2>
      <p>This is Page 2 content.</p>
      <p>Navigated using RouterLink.</p>
    </div>
  `,
  styles: [`
    .page {
      padding: 20px;
      background-color: #f3e5f5;
      border-radius: 8px;
    }
    h2 {
      color: #7b1fa2;
    }
  `]
})
export class Page2Component {
}

