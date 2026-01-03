# Lab 12: Dependency Injection in Angular

## Concept

Dependency Injection (DI) is a design pattern where dependencies are provided to a class rather than the class creating them itself. Angular has a built-in DI system that manages service creation and injection.

## How Dependency Injection Works

### 1. Service Registration

Services are registered with Angular's injector:

```typescript
@Injectable({
  providedIn: 'root'
})
export class MyService {
  // Service implementation
}
```

### 2. Service Injection

Services are injected via constructor:

```typescript
@Component({...})
export class MyComponent {
  constructor(private myService: MyService) {
    // Service is automatically injected
  }
}
```

### 3. Angular Resolves Dependencies

Angular's DI system:
- Creates service instances when needed
- Resolves dependency chains
- Provides the same instance (singleton) when appropriate
- Manages service lifecycle

## Multiple Service Injection

You can inject multiple services in a single constructor:

```typescript
@Component({...})
export class MyComponent {
  constructor(
    private logger: LoggerService,
    private api: ApiService,
    private userService: UserService
  ) {
    // All services are available
  }
}
```

## Service Dependencies

Services can depend on other services:

```typescript
@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // ApiService depends on LoggerService
  constructor(private logger: LoggerService) {
    this.logger.log('ApiService initialized');
  }
}
```

Angular automatically resolves the dependency chain:
1. Angular sees `ApiService` needs `LoggerService`
2. Creates `LoggerService` first (if not exists)
3. Injects `LoggerService` into `ApiService`
4. Creates `ApiService` with the logger

## Injection Order

Angular injects services in the order they appear in the constructor:

```typescript
constructor(
  private serviceA: ServiceA,  // Injected first
  private serviceB: ServiceB,  // Injected second
  private serviceC: ServiceC   // Injected third
) {}
```

## Dependency Injection Benefits

### 1. Loose Coupling
- Components don't create their dependencies
- Dependencies can be easily swapped
- Easier to test with mocks

### 2. Testability
- Easy to inject mock services in tests
- Isolated unit testing
- No need to create real dependencies

### 3. Reusability
- Services can be shared across components
- Single source of truth
- Consistent behavior

### 4. Maintainability
- Clear dependency relationships
- Easy to refactor
- Centralized configuration

## Example: Service Chain

```typescript
// LoggerService (no dependencies)
@Injectable({ providedIn: 'root' })
export class LoggerService {
  log(message: string) { console.log(message); }
}

// ApiService (depends on LoggerService)
@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private logger: LoggerService) {}
  
  fetchData() {
    this.logger.log('Fetching data...');
    // API call
  }
}

// Component (depends on both)
@Component({...})
export class MyComponent {
  constructor(
    private logger: LoggerService,
    private api: ApiService
  ) {}
}
```

## Circular Dependencies

Avoid circular dependencies:

```typescript
// ❌ BAD - Circular dependency
@Injectable()
export class ServiceA {
  constructor(private serviceB: ServiceB) {}
}

@Injectable()
export class ServiceB {
  constructor(private serviceA: ServiceA) {}
}
```

**Solution:** Refactor to break the cycle, or use `Injector` to lazily inject.

## Injection Tokens

For non-class dependencies, use injection tokens:

```typescript
import { InjectionToken } from '@angular/core';

export const API_URL = new InjectionToken<string>('API_URL');

// Provide it
providers: [
  { provide: API_URL, useValue: 'https://api.example.com' }
]

// Inject it
constructor(@Inject(API_URL) private apiUrl: string) {}
```

## How to Use

1. Import the component:
```typescript
import { DiDemoComponent } from './labs/12-dependency-injection/di-demo.component';
```

2. Use in template:
```html
<app-di-demo></app-di-demo>
```

## Key Takeaways

- **Dependency Injection** provides dependencies to classes
- **Constructor injection** is the standard way to inject services
- **Multiple services** can be injected in one constructor
- **Services can depend** on other services
- **Angular resolves** dependency chains automatically
- **Singleton services** share the same instance
- **DI improves** testability and maintainability
- **Loose coupling** makes code more flexible
- **Injection order** follows constructor parameter order
- **Avoid circular** dependencies

