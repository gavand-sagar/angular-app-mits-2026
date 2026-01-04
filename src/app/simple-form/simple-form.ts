import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-simple-form',
  imports: [FormsModule,CommonModule],
  templateUrl: './simple-form.html',
  styleUrl: './simple-form.css',
})
export class SimpleForm {

  txtName:string = ''

  quickChange(){
    this.txtName = "Sagar"
  }

  handleSubmit(){
    //read the value of input
    console.log(this.txtName)
  }
}
