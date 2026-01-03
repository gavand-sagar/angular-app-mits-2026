import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoggerService } from './logger.service';
import { ApiService } from './api.service';

@Component({
  selector: 'app-di-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './di-demo.component.html',
  styleUrl: './di-demo.component.css'
})
export class DiDemoComponent implements OnInit {
  messages: string[] = [];
  data: any = null;

  // Multiple services injected via constructor
  constructor(
    private logger: LoggerService,
    private api: ApiService
  ) {
    this.logger.log('DiDemoComponent created');
    this.messages.push('Component initialized with multiple services');
  }

  ngOnInit(): void {
    this.logger.log('Component ngOnInit called');
    this.loadData();
  }

  loadData(): void {
    this.logger.log('Loading data...');
    this.api.fetchData().then((result) => {
      this.data = result;
      this.messages.push('Data loaded successfully');
    });
  }

  saveData(): void {
    const testData = { id: 1, name: 'Test' };
    this.api.saveData(testData);
    this.messages.push('Data saved');
  }

  clearMessages(): void {
    this.messages = [];
    this.logger.log('Messages cleared');
  }
}

