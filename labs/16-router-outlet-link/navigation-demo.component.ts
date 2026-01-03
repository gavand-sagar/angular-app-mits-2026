import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-navigation-demo',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navigation-demo.component.html',
  styleUrl: './navigation-demo.component.css'
})
export class NavigationDemoComponent {
  constructor(private router: Router) {}

  navigateProgrammatically() {
    this.router.navigate(['/page2']);
  }
}

