import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedService } from './shared.service';

@Component({
  selector: 'app-root-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './root-demo.component.html',
  styleUrl: './root-demo.component.css'
})
export class RootDemoComponent {
  constructor(public sharedService: SharedService) {}
}

