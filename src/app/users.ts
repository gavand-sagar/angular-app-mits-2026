import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Users {
  private count: number = 0;

  updateCount(number: number) {
    this.count = number
  }

  increment() {
    this.count = this.count + 1
  }

  getCount(): number {
    return this.count
  }
}
