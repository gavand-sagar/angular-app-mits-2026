import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms";

@Component({
  selector: 'app-reactive-form',
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.css',
})
export class ReactiveForm {
  userForm = new FormGroup({
    username: new FormControl('', [Validators.required,Validators.minLength(5),Validators.maxLength(25)]),
    dob: new FormControl(),
    city: new FormControl()
  });

  handleSubmit() {
  }
}
