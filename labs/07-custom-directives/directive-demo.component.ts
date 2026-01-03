import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HighlightDirective } from './highlight.directive';

@Component({
  selector: 'app-directive-demo',
  standalone: true,
  imports: [CommonModule, HighlightDirective],
  templateUrl: './directive-demo.component.html',
  styleUrl: './directive-demo.component.css'
})
export class DirectiveDemoComponent {
  highlightColor = 'lightblue';
  defaultColor = '#f0f0f0';
  
  items = [
    'Item 1 - Hover to highlight',
    'Item 2 - Hover to highlight',
    'Item 3 - Hover to highlight'
  ];
}

