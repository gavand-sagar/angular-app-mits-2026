import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SharedService {
  private instanceId: string;

  constructor() {
    this.instanceId = `Root-${Math.random().toString(36).substr(2, 9)}`;
    console.log(`SharedService created with ID: ${this.instanceId}`);
  }

  getInstanceId(): string {
    return this.instanceId;
  }

  getData(): string {
    return `Data from ${this.instanceId}`;
  }
}

