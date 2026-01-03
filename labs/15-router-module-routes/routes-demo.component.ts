import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-routes-demo',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './routes-demo.component.html',
  styleUrl: './routes-demo.component.css'
})
export class RoutesDemoComponent {
}

