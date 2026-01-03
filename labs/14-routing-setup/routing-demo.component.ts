import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-routing-demo',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './routing-demo.component.html',
  styleUrl: './routing-demo.component.css'
})
export class RoutingDemoComponent {
}

