# Lab 13: Hierarchical Injectors (Root vs Component Level)

## Concept

Angular's Dependency Injection system uses a hierarchical injector tree. Services can be provided at different levels, and Angular searches up the injector tree to find the service.

## Injector Hierarchy

Angular's injector tree:
1. **Root Injector** (Application level)
2. **Module Injector** (Feature modules)
3. **Component Injector** (Component level)

When a service is requested, Angular searches:
1. Component injector (if service provided there)
2. Parent component injectors
3. Module injectors
4. Root injector

## Root-Level Service

### providedIn: 'root'

```typescript
@Injectable({
  providedIn: 'root'
})
export class SharedService {
  // Service implementation
}
```

**Characteristics:**
- **Singleton**: One instance for entire application
- **Shared**: All components share the same instance
- **Lifetime**: Lives for the lifetime of the app
- **Lazy**: Created when first injected
- **Tree-shakeable**: Can be removed if unused

### Usage

```typescript
@Component({...})
export class MyComponent {
  constructor(private sharedService: SharedService) {
    // All components get the same instance
  }
}
```

## Component-Level Service

### Component Providers

```typescript
@Injectable()  // No providedIn
export class ComponentLevelService {
  // Service implementation
}

@Component({
  providers: [ComponentLevelService],  // Provided at component level
  // ...
})
export class MyComponent {
  constructor(private componentService: ComponentLevelService) {
    // Each component gets its own instance
  }
}
```

**Characteristics:**
- **New Instance**: Each component gets a new instance
- **Isolated**: Instances are independent
- **Lifetime**: Lives as long as the component
- **Destroyed**: When component is destroyed

## Comparison

| Aspect | Root-Level | Component-Level |
|--------|-----------|------------------|
| **Instance** | Singleton (shared) | New instance per component |
| **Scope** | Application-wide | Component and children |
| **Lifetime** | App lifetime | Component lifetime |
| **Use Case** | Shared state, utilities | Component-specific state |
| **Performance** | Better (one instance) | More instances created |

## When to Use Root-Level

Use `providedIn: 'root'` for:
- **Shared services**: Used across multiple components
- **State management**: Global application state
- **API services**: HTTP clients, data services
- **Utilities**: Logging, configuration
- **Singletons**: Services that should have one instance

## When to Use Component-Level

Use component providers for:
- **Component-specific state**: State isolated to component
- **Temporary services**: Services that should be destroyed with component
- **Testing**: Easier to test with isolated instances
- **Feature isolation**: Services specific to a feature component

## Example: Root-Level Service

```typescript
@Injectable({
  providedIn: 'root'
})
export class SharedService {
  private data: string = 'Shared Data';
  
  getData(): string {
    return this.data;
  }
}

// Component 1
@Component({...})
export class Component1 {
  constructor(public service: SharedService) {}
}

// Component 2
@Component({...})
export class Component2 {
  constructor(public service: SharedService) {}
}

// Both components share the same instance
```

## Example: Component-Level Service

```typescript
@Injectable()
export class ComponentService {
  private data: string = 'Component Data';
  
  getData(): string {
    return this.data;
  }
}

// Component 1
@Component({
  providers: [ComponentService],
  // ...
})
export class Component1 {
  constructor(public service: ComponentService) {}
}

// Component 2
@Component({
  providers: [ComponentService],
  // ...
})
export class Component2 {
  constructor(public service: ComponentService) {}
}

// Each component has its own instance
```

## Injector Resolution

When Angular needs to inject a service:

1. **Check component injector** (if service provided there)
2. **Check parent component injectors** (up the tree)
3. **Check module injectors**
4. **Check root injector**

First match wins - Angular uses the first provider it finds.

## Child Components

Component-level services are available to:
- The component itself
- All child components
- All descendant components

```typescript
@Component({
  providers: [MyService],
  // ...
})
export class ParentComponent {
  constructor(private service: MyService) {}
}

@Component({...})
export class ChildComponent {
  constructor(private service: MyService) {
    // Gets the same instance as parent
  }
}
```

## How to Use

1. Import the component:
```typescript
import { HierarchicalDemoComponent } from './labs/13-hierarchical-injectors/hierarchical-demo.component';
```

2. Use in template:
```html
<app-hierarchical-demo></app-hierarchical-demo>
```

## Key Takeaways

- **Hierarchical injectors** form a tree structure
- **Root-level services** (`providedIn: 'root'`) are singletons
- **Component-level services** create new instances per component
- **Angular searches** up the injector tree to find services
- **Root-level** is best for shared services
- **Component-level** is best for isolated state
- **Child components** can access parent's component-level services
- **Lifetime** differs: root = app lifetime, component = component lifetime
- **Performance**: Root-level is more efficient (one instance)
- **Use case** determines which level to use

