import { Component, signal } from '@angular/core';
import { CommonModule, DatePipe, CurrencyPipe, JsonPipe, UpperCasePipe, LowerCasePipe, DecimalPipe, PercentPipe } from '@angular/common';

@Component({
  selector: 'app-pipes-demo',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    CurrencyPipe,
    JsonPipe,
    UpperCasePipe,
    LowerCasePipe,
    DecimalPipe,
    PercentPipe
  ],
  templateUrl: './pipes-demo.component.html',
  styleUrl: './pipes-demo.component.css'
})
export class PipesDemoComponent {
  // Date examples
  currentDate = signal(new Date());
  pastDate = signal(new Date(2020, 0, 15, 14, 30));
  futureDate = signal(new Date(2025, 11, 25));
  
  // Currency examples
  price = signal(99.99);
  discount = signal(49.50);
  total = signal(149.49);
  
  // JSON examples
  user = signal({
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    address: {
      street: '123 Main St',
      city: 'New York',
      zip: '10001'
    },
    hobbies: ['reading', 'coding', 'gaming']
  });
  
  simpleArray = signal([1, 2, 3, 4, 5]);
  
  // String examples
  title = signal('Angular Pipes Demo');
  description = signal('Learning Built-in Pipes');
  
  // Number examples
  decimalValue = signal(123.456789);
  percentageValue = signal(0.75);
}

