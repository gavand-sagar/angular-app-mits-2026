import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-params-demo',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './params-demo.component.html',
  styleUrl: './params-demo.component.css'
})
export class ParamsDemoComponent {
}

