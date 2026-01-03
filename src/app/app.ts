import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
// import { Users } from './users';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLinkWithHref],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // protected readonly title = signal('my-app');
  // constructor(public service:Users){

  // }
  // handleClick(){
  //   console.log("API CALLED")
  // }

  // change(){
  //   this.service.updateCount(this.service.getCount() + 1)
  // }
}


