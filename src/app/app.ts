import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { SimpleForm } from './simple-form/simple-form';
import { ReactiveForm } from './reactive-form/reactive-form';
import { RxjsDemo } from "./rxjs-demo/rxjs-demo";
import { RxjsDemo2 } from "./rxjs-demo-2/rxjs-demo-2";
import { Signals } from "./signals/signals";
import { OnPushDemo } from './on-push-demo/on-push-demo';
import { OutsideZone } from "./outside-zone/outside-zone";
// import { Users } from './users';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLinkWithHref, ReactiveForm, RxjsDemo, RxjsDemo2, Signals, OnPushDemo, OutsideZone],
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

  handleOnTextChange(value:string){
    console.log(value)
  }
}


