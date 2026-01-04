import { Component, OnInit, OnDestroy } from '@angular/core';
import { Observable, of, from, Subscription } from 'rxjs';
import { map, filter, take } from 'rxjs/operators';

@Component({
  selector: 'app-rxjs-demo',
  standalone: true,
  imports: [],
  templateUrl: './rxjs-demo.component.html',
  styleUrl: './rxjs-demo.component.css'
})
export class RxjsDemoComponent implements OnInit, OnDestroy {
  // Store subscriptions to clean them up later
  private subscriptions = new Subscription();

  // Properties to display in template
  numbersOutput: number[] = [];
  filteredNumbers: number[] = [];
  doubledNumbers: number[] = [];
  stringOutput: string[] = [];
  currentValue: string = 'Click buttons to see RxJS in action';

  ngOnInit() {
    // Initialize with empty arrays
    this.numbersOutput = [];
    this.filteredNumbers = [];
    this.doubledNumbers = [];
    this.stringOutput = [];
  }

  ngOnDestroy() {
    // Clean up all subscriptions to prevent memory leaks
    this.subscriptions.unsubscribe();
  }

  // Creating Observable with of() - emits values immediately
  demoOf() {
    this.stringOutput = [];
    const numbers$ = of(1, 2, 3, 4, 5);

    const subscription = numbers$.subscribe({
      next: (value) => {
        console.log('of() emitted:', value);
        this.stringOutput.push(`Received: ${value}`);
      },
      complete: () => {
        this.stringOutput.push('Observable completed!');
      }
    });

    this.subscriptions.add(subscription);
  }

  // Creating Observable with from() - converts array to observable
  demoFrom() {
    this.numbersOutput = [];
    const numbersArray = [10, 20, 30, 40, 50];
    const numbers$ = from(numbersArray);

    const subscription = numbers$.subscribe({
      next: (value) => {
        console.log('from() emitted:', value);
        this.numbersOutput.push(value);
      },
      complete: () => {
        console.log('from() completed');
      }
    });

    this.subscriptions.add(subscription);
  }

  // Using map() operator to transform values
  demoMap() {
    this.doubledNumbers = [];
    const numbers$ = from([1, 2, 3, 4, 5]);

    const doubled$ = numbers$.pipe(
      map(num => num * 2)  // Transform each value
    );

    const subscription = doubled$.subscribe({
      next: (value) => {
        console.log('Doubled:', value);
        this.doubledNumbers.push(value);
      },
      complete: () => {
        console.log('map() completed');
      }
    });

    this.subscriptions.add(subscription);
  }

  // Using filter() operator to filter values
  demoFilter() {
    this.filteredNumbers = [];
    const numbers$ = from([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

    const evenNumbers$ = numbers$.pipe(
      filter(num => num % 2 === 0)  // Keep only even numbers
    );

    const subscription = evenNumbers$.subscribe({
      next: (value) => {
        console.log('Even number:', value);
        this.filteredNumbers.push(value);
      },
      complete: () => {
        console.log('filter() completed');
      }
    });

    this.subscriptions.add(subscription);
  }

  // Chaining multiple operators
  demoChain() {
    this.doubledNumbers = [];
    const numbers$ = from([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

    const processed$ = numbers$.pipe(
      filter(num => num % 2 === 0),  // First filter even numbers
      map(num => num * 3),            // Then multiply by 3
      take(3)                         // Take only first 3 values
    );

    const subscription = processed$.subscribe({
      next: (value) => {
        console.log('Chained result:', value);
        this.doubledNumbers.push(value);
      },
      complete: () => {
        console.log('Chain completed');
      }
    });

    this.subscriptions.add(subscription);
  }

  // Clear all outputs
  clear() {
    this.numbersOutput = [];
    this.filteredNumbers = [];
    this.doubledNumbers = [];
    this.stringOutput = [];
    this.currentValue = 'Cleared!';
  }
}

