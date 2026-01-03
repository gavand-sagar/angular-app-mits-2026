import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReversePipe } from './reverse.pipe';

@Component({
  selector: 'app-pipe-demo',
  standalone: true,
  imports: [CommonModule, FormsModule, ReversePipe],
  templateUrl: './pipe-demo.component.html',
  styleUrl: './pipe-demo.component.css'
})
export class PipeDemoComponent {
  text = signal('Hello World');
  sentence = signal('Angular Custom Pipes');
  number = signal(12345);
  
  items = signal([
    'Apple',
    'Banana',
    'Cherry',
    'Date'
  ]);
}

