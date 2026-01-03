# Lab 10: Why Services? Separation of Concerns

## Concept

Services in Angular help achieve **separation of concerns** by moving business logic out of components and into dedicated service classes. This makes code more maintainable, testable, and reusable.

## The Problem: Without Services

When business logic is mixed with component logic:

```typescript
@Component({...})
export class MyComponent {
  // ❌ Business logic in component
  private items: string[] = [];
  
  loadData() {
    // API call logic mixed with component
    this.items = ['Item 1', 'Item 2'];
  }
  
  addItem(item: string) {
    // Business logic in component
    this.items.push(item);
  }
  
  // UI logic also here
  isVisible = true;
}
```

### Problems:
- **Hard to test** - Business logic tied to component
- **Hard to reuse** - Logic can't be shared between components
- **Hard to maintain** - Component does too many things
- **Violates Single Responsibility Principle**

## The Solution: With Services

Separate business logic into services:

```typescript
// Service handles business logic
@Injectable({ providedIn: 'root' })
export class DataService {
  private items: string[] = [];
  
  loadData() {
    // Business logic here
    this.items = ['Item 1', 'Item 2'];
  }
  
  addItem(item: string) {
    this.items.push(item);
  }
}

// Component handles UI only
@Component({...})
export class MyComponent {
  constructor(private dataService: DataService) {}
  
  // Component delegates to service
  addItem(item: string) {
    this.dataService.addItem(item);
  }
  
  // UI logic stays in component
  isVisible = true;
}
```

### Benefits:
- **Easier to test** - Service can be tested independently
- **Reusable** - Service can be used in multiple components
- **Maintainable** - Clear separation of concerns
- **Follows Single Responsibility Principle**

## Separation of Concerns

### Component Responsibilities:
- **UI Logic**: Display, user interactions, view state
- **Template Binding**: Connect template to component data
- **Event Handling**: User actions, form submissions
- **Presentation**: How data is displayed

### Service Responsibilities:
- **Business Logic**: Data processing, calculations
- **Data Management**: CRUD operations, state management
- **API Communication**: HTTP requests, data fetching
- **Shared State**: Data shared across components

## When to Use Services

Use services for:
- **Data sharing** between components
- **API calls** and HTTP requests
- **Business logic** and calculations
- **State management** (shared state)
- **Utility functions** used across app
- **Authentication** and authorization
- **Logging** and error handling

## Example: Data Service

```typescript
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private data: string[] = [];

  addItem(item: string): void {
    this.data.push(item);
  }

  getItems(): string[] {
    return this.data;
  }

  clearItems(): void {
    this.data = [];
  }
}
```

## Example: Component Using Service

```typescript
import { Component } from '@angular/core';
import { DataService } from './data.service';

@Component({
  selector: 'app-my-component',
  // ...
})
export class MyComponent {
  constructor(private dataService: DataService) {}
  
  addItem(item: string) {
    this.dataService.addItem(item);
  }
  
  getItems() {
    return this.dataService.getItems();
  }
}
```

## Key Principles

### Single Responsibility Principle
- Each class should have one reason to change
- Components = UI concerns
- Services = Business logic concerns

### Dependency Injection
- Services are injected into components
- Angular's DI system manages service instances
- Makes code more testable and flexible

### Reusability
- Services can be used in multiple components
- Business logic is centralized
- Changes in one place affect all consumers

## How to Use

1. Compare the two approaches:
```typescript
import { WithoutServiceComponent } from './labs/10-services-intro/without-service.component';
import { WithServiceComponent } from './labs/10-services-intro/with-service.component';
```

2. Use in template:
```html
<app-without-service></app-without-service>
<app-with-service></app-with-service>
```

## Key Takeaways

- **Services separate** business logic from UI logic
- **Components** should focus on presentation
- **Services** handle business logic and data
- **Separation of concerns** makes code maintainable
- **Reusability** - services can be shared
- **Testability** - services can be tested independently
- **Single Responsibility** - each class has one job
- **Dependency Injection** - Angular injects services automatically
- **Better architecture** - clear boundaries between layers

