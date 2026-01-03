import { Injectable } from '@angular/core';
import { LoggerService } from './logger.service';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // ApiService depends on LoggerService
  constructor(private logger: LoggerService) {
    this.logger.log('ApiService initialized');
  }

  fetchData(): Promise<any> {
    this.logger.log('Fetching data from API...');
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        this.logger.log('Data fetched successfully');
        resolve({ data: 'Sample data' });
      }, 1000);
    });
  }

  saveData(data: any): void {
    this.logger.log(`Saving data: ${JSON.stringify(data)}`);
    // Simulate save operation
  }
}

