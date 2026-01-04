# Lab 19: Template-Driven Forms

## Concept

Template-driven forms are the simplest way to create forms in Angular. They use directives in the template to create and manage form controls, with two-way data binding using `ngModel`.

## Key Features

- **Simple Setup**: Just import `FormsModule` and use `ngModel`
- **Two-Way Binding**: `[(ngModel)]` automatically syncs form inputs with component properties
- **Template-Based**: Form logic is defined in the template, not the component class
- **HTML5 Validation**: Uses native HTML5 validation attributes

## Code Walkthrough

### Component Class (`simple-form.component.ts`)

```typescript
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-simple-form',
  standalone: true,
  imports: [FormsModule],  // Required for template-driven forms
  templateUrl: './simple-form.component.html',
  styleUrl: './simple-form.component.css'
})
export class SimpleFormComponent {
  name = '';
  email = '';
  country = '';
  newsletter = false;
  gender = '';
  birthdate = '';

  onSubmit() {
    const formData = {
      name: this.name,
      email: this.email,
      country: this.country,
      newsletter: this.newsletter,
      gender: this.gender,
      birthdate: this.birthdate
    };
    console.log('Form submitted:', formData);
  }
}
```

**Key Points:**
- Import `FormsModule` in the component's `imports` array
- Define properties in the component to hold form values
- Create a method to handle form submission

### Template (`simple-form.component.html`)

```html
<form (ngSubmit)="onSubmit()" #formRef="ngForm">
  <input
    type="text"
    name="name"
    [(ngModel)]="name"
    required
  />
  <button type="submit">Submit</button>
</form>
```

**Key Directives:**

1. **`(ngSubmit)`**: Event binding that triggers when the form is submitted
   - Only fires when form is valid (if validation is present)
   - Prevents default form submission behavior

2. **`[(ngModel)]`**: Two-way data binding
   - `[ngModel]`: Property binding (component → template)
   - `(ngModel)`: Event binding (template → component)
   - `[(ngModel)]`: Shorthand for both (banana-in-a-box syntax)

3. **`#formRef="ngForm"`**: Template reference variable
   - Gives access to the form's state (valid, invalid, touched, etc.)
   - Can be used to disable submit button when form is invalid

4. **`name` attribute**: Required for `ngModel` to work
   - Each form control must have a unique `name` attribute
   - Angular uses this to track form controls
   - **Exception**: Radio buttons in the same group must share the same `name` attribute

## Form Control Types

### Text Input
```html
<input
  type="text"
  name="name"
  [(ngModel)]="name"
  required
  placeholder="Enter your name"
/>
```

### Email Input
```html
<input
  type="email"
  name="email"
  [(ngModel)]="email"
  required
  placeholder="Enter your email"
/>
```

### Select Dropdown
```html
<select name="country" [(ngModel)]="country" required>
  <option value="">Select a country</option>
  <option value="USA">USA</option>
  <option value="Canada">Canada</option>
  <option value="UK">UK</option>
  <!-- more options -->
</select>
```

**Key Points:**
- Use `<select>` element with `[(ngModel)]` binding
- Each `<option>` should have a `value` attribute
- Include an empty option as placeholder (optional but recommended)
- Works with `required` validation like other inputs

### Checkbox
```html
<input
  type="checkbox"
  name="newsletter"
  [(ngModel)]="newsletter"
  id="newsletter"
/>
<label for="newsletter">Subscribe to newsletter</label>
```

**Key Points:**
- Bind to a `boolean` property in the component
- `true` when checked, `false` when unchecked
- Use `id` and `for` attributes to associate label with checkbox
- Checkboxes are typically optional (no `required` attribute)

### Radio Buttons
```html
<input
  type="radio"
  name="gender"
  [(ngModel)]="gender"
  value="Male"
  id="male"
/>
<label for="male">Male</label>

<input
  type="radio"
  name="gender"
  [(ngModel)]="gender"
  value="Female"
  id="female"
/>
<label for="female">Female</label>
```

**Key Points:**
- All radio buttons in a group must have the **same `name` attribute**
- Each radio button has a unique `value` attribute
- Bind to a `string` property in the component
- The bound property will contain the `value` of the selected radio button
- Use `id` and `for` attributes to associate labels with radio buttons

### Date Input
```html
<input
  type="date"
  name="birthdate"
  [(ngModel)]="birthdate"
  required
/>
```

**Key Points:**
- Use `type="date"` for date selection
- Binds to a `string` property (format: `YYYY-MM-DD`)
- Browser provides native date picker UI
- Works with `required` validation

## How It Works

1. **Form Initialization**: When Angular encounters `[(ngModel)]`, it creates a `FormControl` for that input
2. **Two-Way Binding**: Changes in the input update the component property, and vice versa
3. **Form Submission**: When the form is submitted, `(ngSubmit)` calls the handler method
4. **Validation**: HTML5 validation attributes (`required`, `email`, `min`, `max`, etc.) are automatically checked

## Form State

The form reference variable (`#formRef`) provides access to form state:

- `formRef.valid`: `true` if all form controls are valid
- `formRef.invalid`: `true` if any form control is invalid
- `formRef.touched`: `true` if user has interacted with the form
- `formRef.untouched`: `true` if user hasn't interacted with the form
- `formRef.dirty`: `true` if any value has been changed
- `formRef.pristine`: `true` if no values have been changed

## Example Usage

```html
<button type="submit" [disabled]="!formRef.valid">
  Submit
</button>
```

This disables the submit button when the form is invalid.

## How to Use

1. Import the component in your app:
```typescript
import { SimpleFormComponent } from './labs/19-template-driven-forms/simple-form.component';

@Component({
  imports: [SimpleFormComponent],
  // ...
})
```

2. Use it in your template:
```html
<app-simple-form></app-simple-form>
```

## Key Takeaways

- **FormsModule** must be imported for template-driven forms to work
- **`[(ngModel)]`** provides two-way data binding between form inputs and component properties
- **`name` attribute** is required on each form control using `ngModel`
- **`(ngSubmit)`** handles form submission and only fires for valid forms
- **Template reference variables** (`#formRef`) give access to form state
- **HTML5 validation** works automatically with template-driven forms
- **Select dropdowns** use `<select>` with `[(ngModel)]` and `<option>` elements
- **Checkboxes** bind to boolean properties and use `type="checkbox"`
- **Radio buttons** must share the same `name` attribute to work as a group
- **Date inputs** use `type="date"` and bind to string properties (YYYY-MM-DD format)
- Template-driven forms are simpler but less flexible than reactive forms

## When to Use Template-Driven Forms

- Simple forms with basic validation
- Forms that don't require complex validation logic
- Quick prototypes or simple applications
- When you prefer declarative, template-based approach

