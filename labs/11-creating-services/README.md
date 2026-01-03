# Lab 11: Creating & Injecting Services (@Injectable)

## Concept

Services in Angular are classes decorated with `@Injectable` that contain business logic and can be injected into components, directives, and other services using Angular's Dependency Injection (DI) system.

## Creating a Service

### Step 1: Use @Injectable Decorator

```typescript
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // Service logic here
}
```

### @Injectable Decorator

The `@Injectable` decorator marks a class as a service that can be injected.

**Key Properties:**
- `providedIn`: Where the service is provided
  - `'root'`: Service is provided at the root level (singleton)
  - `'platform'`: Shared across all apps
  - `'any'`: Creates a new instance for each lazy-loaded module
  - Component/Directive: Provided at component level

### Step 2: Add Service Logic

```typescript
@Injectable({
  providedIn: 'root'
})
export class UserService {
  private users: User[] = [];

  getUsers(): User[] {
    return this.users;
  }

  addUser(user: User): void {
    this.users.push(user);
  }
}
```

## Injecting a Service

### Constructor Injection (Recommended)

```typescript
import { Component } from '@angular/core';
import { UserService } from './user.service';

@Component({
  selector: 'app-my-component',
  // ...
})
export class MyComponent {
  constructor(private userService: UserService) {
    // Service is now available as this.userService
  }
}
```

### Using the Service

```typescript
export class MyComponent {
  users: User[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.users = this.userService.getUsers();
  }

  addUser(user: User): void {
    this.userService.addUser(user);
    this.loadUsers();
  }
}
```

## Service Lifecycle

### providedIn: 'root'

```typescript
@Injectable({
  providedIn: 'root'
})
export class MyService {
  // Single instance shared across entire app
}
```

**Characteristics:**
- **Singleton**: One instance for entire app
- **Lazy-loaded**: Service is only created when first injected
- **Tree-shakeable**: Service can be removed if unused

### Component-Level Service

```typescript
@Injectable()
export class MyService {
  // No providedIn
}

@Component({
  providers: [MyService],
  // ...
})
export class MyComponent {
  constructor(private myService: MyService) {}
}
```

**Characteristics:**
- **New instance** for each component
- **Isolated**: Each component gets its own instance
- **Destroyed** when component is destroyed

## Complete Example

### Service

```typescript
import { Injectable } from '@angular/core';

export interface User {
  id: number;
  name: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private users: User[] = [];

  getUsers(): User[] {
    return this.users;
  }

  getUserById(id: number): User | undefined {
    return this.users.find(user => user.id === id);
  }

  addUser(user: User): void {
    this.users.push(user);
  }
}
```

### Component Using Service

```typescript
import { Component, OnInit } from '@angular/core';
import { UserService, User } from './user.service';

@Component({
  selector: 'app-user-list',
  // ...
})
export class UserListComponent implements OnInit {
  users: User[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.users = this.userService.getUsers();
  }

  addUser(user: User): void {
    this.userService.addUser(user);
    this.loadUsers();
  }
}
```

## Best Practices

1. **Use `providedIn: 'root'`** for most services
2. **Keep services focused** on a single responsibility
3. **Use interfaces** for type safety
4. **Make services standalone** (no NgModule needed)
5. **Inject in constructor** (not in methods)
6. **Use private** for injected services (TypeScript shorthand)

## Service vs Component

| Aspect | Service | Component |
|--------|---------|-----------|
| Purpose | Business logic | UI/Presentation |
| Lifecycle | Long-lived | Created/destroyed with view |
| Reusability | High | Lower |
| State | Shared state | Component state |
| Testing | Easy to test | Requires component setup |

## How to Use

1. Import the service and component:
```typescript
import { ServiceDemoComponent } from './labs/11-creating-services/service-demo.component';
```

2. Use in template:
```html
<app-service-demo></app-service-demo>
```

## Key Takeaways

- **@Injectable decorator** marks a class as a service
- **providedIn: 'root'** creates a singleton service
- **Constructor injection** is the recommended way to inject services
- **Services contain** business logic and data management
- **Components inject** services to use their functionality
- **Dependency Injection** is handled automatically by Angular
- **Services are singletons** when provided at root level
- **TypeScript shorthand** `private` in constructor automatically creates property
- **Standalone services** don't require NgModule declarations

