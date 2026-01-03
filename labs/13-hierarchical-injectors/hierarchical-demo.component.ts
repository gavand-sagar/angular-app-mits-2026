import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RootDemoComponent } from './root-demo.component';
import { ComponentDemoComponent } from './component-demo.component';

@Component({
  selector: 'app-hierarchical-demo',
  standalone: true,
  imports: [CommonModule, RootDemoComponent, ComponentDemoComponent],
  templateUrl: './hierarchical-demo.component.html',
  styleUrl: './hierarchical-demo.component.css'
})
export class HierarchicalDemoComponent {
}

