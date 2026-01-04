import { Component, signal, computed, effect } from '@angular/core';

@Component({
  selector: 'app-signals-demo',
  standalone: true,
  imports: [],
  templateUrl: './signals-demo.component.html',
  styleUrl: './signals-demo.component.css'
})
export class SignalsDemoComponent {
  // Creating signals with initial values
  count = signal(0);
  firstName = signal('John');
  lastName = signal('Doe');

  // Computed signal - automatically updates when dependencies change
  fullName = computed(() => {
    return `${this.firstName()} ${this.lastName()}`;
  });

  // Another computed signal using count
  doubleCount = computed(() => this.count() * 2);

  constructor() {
    // Effect - runs automatically when signals change
    effect(() => {
      console.log('Count changed to:', this.count());
    });
  }

  // Update signal using set()
  increment() {
    this.count.set(this.count() + 1);
  }

  decrement() {
    this.count.set(this.count() - 1);
  }

  // Update signal using update()
  incrementBy(value: number) {
    this.count.update(current => current + value);
  }

  // Update multiple signals
  updateName(first: string, last: string) {
    this.firstName.set(first);
    this.lastName.set(last);
  }

  // Reset to initial value
  reset() {
    this.count.set(0);
    this.firstName.set('John');
    this.lastName.set('Doe');
  }
}

