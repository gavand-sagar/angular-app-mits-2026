# Lab 20: Reactive Forms

## Concept

Reactive forms are a model-driven approach to handling form inputs in Angular. Unlike template-driven forms, reactive forms are defined programmatically in the component class using `FormGroup` and `FormControl`, providing more control and better testability.

## Key Features

- **Programmatic Control**: Form structure is defined in the component class, not the template
- **Reactive**: Built on RxJS observables for reactive programming patterns
- **Type-Safe**: Better TypeScript support and type checking
- **Testable**: Easier to unit test since logic is in the component class
- **Flexible Validation**: More powerful and flexible validation options

## Code Walkthrough

### Component Class (`reactive-form.component.ts`)

```typescript
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],  // Required for reactive forms
  templateUrl: './reactive-form.component.html',
  styleUrl: './reactive-form.component.css'
})
export class ReactiveFormComponent {
  form = new FormGroup({
    name: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email])
  });

  onSubmit() {
    if (this.form.valid) {
      console.log('Form submitted:', this.form.value);
    }
  }
}
```

**Key Points:**
- Import `ReactiveFormsModule` in the component's `imports` array
- Create a `FormGroup` that contains `FormControl` instances
- Each `FormControl` takes an initial value and an array of validators
- Access form values via `this.form.value`
- Check form validity with `this.form.valid`

### Template (`reactive-form.component.html`)

```html
<form [formGroup]="form" (ngSubmit)="onSubmit()">
  <input type="text" formControlName="name" />
  <input type="email" formControlName="email" />
  <button type="submit" [disabled]="!form.valid">Submit</button>
</form>
```

**Key Directives:**

1. **`[formGroup]="form"`**: Property binding that connects the form element to the FormGroup
   - Must be on the `<form>` element
   - Binds the template form to the component's FormGroup instance

2. **`formControlName="name"`**: Directive that connects an input to a FormControl
   - Must be used inside a `[formGroup]` directive
   - The value must match a key in the FormGroup
   - No `name` attribute needed (unlike template-driven forms)

3. **`(ngSubmit)`**: Event binding for form submission
   - Same as template-driven forms
   - Fires when form is submitted

## FormGroup vs FormControl

### FormGroup
- Container for multiple form controls
- Tracks the validity and value of all controls together
- Provides properties like `valid`, `invalid`, `touched`, `dirty`, `value`

### FormControl
- Represents a single form input
- Tracks the value, validation status, and user interaction for one field
- Can be accessed via `form.get('controlName')` or `form.controls.controlName`

## Validation

### Built-in Validators

```typescript
import { Validators } from '@angular/forms';

// Single validator
name: new FormControl('', Validators.required)

// Multiple validators (array)
email: new FormControl('', [Validators.required, Validators.email])
```

Common validators:
- `Validators.required`: Field must have a value
- `Validators.email`: Value must be a valid email format
- `Validators.minLength(n)`: Minimum length requirement
- `Validators.maxLength(n)`: Maximum length requirement
- `Validators.pattern(regex)`: Custom pattern matching

### Accessing Validation Errors

```typescript
// In component
get nameControl() {
  return this.form.get('name');
}

// In template
<div *ngIf="nameControl?.invalid && nameControl?.touched">
  <span *ngIf="nameControl?.errors?.['required']">Name is required</span>
</div>
```

## Form State

The FormGroup and FormControl provide state information:

### FormGroup State
- `form.valid`: `true` if all controls are valid
- `form.invalid`: `true` if any control is invalid
- `form.touched`: `true` if user has interacted with any control
- `form.untouched`: `true` if user hasn't interacted with any control
- `form.dirty`: `true` if any value has been changed
- `form.pristine`: `true` if no values have been changed
- `form.value`: Object containing all form values
- `form.get('controlName')`: Get a specific FormControl

### FormControl State
- `control.valid`: `true` if the control is valid
- `control.invalid`: `true` if the control is invalid
- `control.touched`: `true` if user has interacted with the control
- `control.untouched`: `true` if user hasn't interacted with the control
- `control.dirty`: `true` if the value has been changed
- `control.pristine`: `true` if the value hasn't been changed
- `control.errors`: Object containing validation errors (null if valid)

## FormBuilder (Alternative Approach)

For cleaner syntax, you can use `FormBuilder`:

```typescript
import { FormBuilder } from '@angular/forms';

constructor(private fb: FormBuilder) {
  this.form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]]
  });
}
```

**Benefits:**
- Shorter syntax: `['initialValue', validators]` instead of `new FormControl(...)`
- Less verbose for complex forms
- Same functionality as `new FormGroup()`

## How It Works

1. **Form Initialization**: FormGroup and FormControls are created in the component class
2. **Template Binding**: `[formGroup]` connects the template form to the FormGroup
3. **Control Binding**: `formControlName` connects each input to its FormControl
4. **Two-Way Binding**: Changes in inputs automatically update FormControl values
5. **Validation**: Validators run automatically and update control state
6. **Form Submission**: `(ngSubmit)` calls the handler method when form is submitted

## Reactive Forms vs Template-Driven Forms

| Feature | Reactive Forms | Template-Driven Forms |
|---------|---------------|----------------------|
| **Setup** | FormGroup/FormControl in class | Directives in template |
| **Validation** | Validators in class | HTML5 attributes |
| **Data Model** | Explicit, created in code | Implicit, created by directives |
| **Testing** | Easier to unit test | Requires DOM testing |
| **Complex Forms** | Better for complex scenarios | Better for simple forms |
| **Dynamic Controls** | Easy to add/remove controls | More difficult |
| **Custom Validators** | Straightforward | More complex |

## Example Usage

```html
<!-- Display form values -->
<p>Name: {{ form.value.name }}</p>
<p>Email: {{ form.value.email }}</p>

<!-- Disable submit when invalid -->
<button type="submit" [disabled]="!form.valid">Submit</button>

<!-- Show errors conditionally -->
<div *ngIf="nameControl?.invalid && nameControl?.touched">
  <span *ngIf="nameControl?.errors?.['required']">Required</span>
</div>
```

## How to Use

1. Import the component in your app:
```typescript
import { ReactiveFormComponent } from './labs/20-reactive-forms/reactive-form.component';

@Component({
  imports: [ReactiveFormComponent],
  // ...
})
```

2. Use it in your template:
```html
<app-reactive-form></app-reactive-form>
```

## Key Takeaways

- **ReactiveFormsModule** must be imported for reactive forms to work
- **FormGroup** is a container for multiple FormControls
- **FormControl** represents a single form input with value and validation
- **formControlName** binds template inputs to FormControl instances
- **Validators** are functions that validate form control values
- **Form state** (valid, invalid, touched, dirty) is accessible on both FormGroup and FormControl
- **FormBuilder** provides a cleaner syntax for creating forms
- Reactive forms are better for complex forms and provide better testability
- Form structure is defined in code, making it more maintainable and type-safe

## When to Use Reactive Forms

- Complex forms with dynamic fields
- Forms requiring custom validation logic
- When you need better testability
- Forms with conditional validation
- When you prefer programmatic control
- Applications requiring type safety

