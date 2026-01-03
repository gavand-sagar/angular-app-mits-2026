import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedService } from './shared.service';
import { ComponentLevelService } from './component-level.service';

@Component({
  selector: 'app-component-demo',
  standalone: true,
  imports: [CommonModule],
  providers: [ComponentLevelService], // Service provided at component level
  templateUrl: './component-demo.component.html',
  styleUrl: './component-demo.component.css'
})
export class ComponentDemoComponent {
  constructor(
    public sharedService: SharedService,
    public componentService: ComponentLevelService
  ) {}
}

