import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { getFormatterString } from '../../common';
import { FormattedNamePipe } from '../formatted-name-pipe';

@Component({
  selector: 'app-directives-demo',
  imports: [CommonModule,FormattedNamePipe],
  templateUrl: './directives-demo.html',
  styleUrl: './directives-demo.css',
})
export class DirectivesDemo {
  flag:boolean = true;
  today:Date = new Date()
  amount:number = 123456.09;

  user = {
    "username":"sagar",
    "email":"gavand.sagar.s@gmail.com"
  }

  fullname = "sagar gavand"

  username:string = "Sagar";
  items:string[] = ["Home","About","Gallery","Register"]
}
