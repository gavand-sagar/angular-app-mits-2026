import { Component } from '@angular/core';
import { Users } from '../users';

@Component({
  selector: 'app-child2',
  imports: [],
  // providers:[Users],
  templateUrl: './child2.html',
  styleUrl: './child2.css',
})
export class Child2 {
  constructor(public service: Users) {

  }
}
