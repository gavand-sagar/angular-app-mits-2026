import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-child-routes-demo',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './child-routes-demo.component.html',
  styleUrl: './child-routes-demo.component.css'
})
export class ChildRoutesDemoComponent {
}

