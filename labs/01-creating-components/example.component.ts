import { Component } from '@angular/core';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [],
  templateUrl: './example.component.html',
  styleUrl: './example.component.css'
})
export class ExampleComponent {
  message = 'Hello from Example Component!';
  count = 0;

  increment() {
    this.count++;
  }
}

