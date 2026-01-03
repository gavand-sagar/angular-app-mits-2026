import { Injectable } from '@angular/core';

@Injectable()
export class ComponentLevelService {
  private instanceId: string;

  constructor() {
    this.instanceId = `Component-${Math.random().toString(36).substr(2, 9)}`;
    console.log(`ComponentLevelService created with ID: ${this.instanceId}`);
  }

  getInstanceId(): string {
    return this.instanceId;
  }

  getData(): string {
    return `Data from ${this.instanceId}`;
  }
}

