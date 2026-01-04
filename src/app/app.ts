import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { SimpleForm } from './simple-form/simple-form';
import { ReactiveForm } from './reactive-form/reactive-form';
import { RxjsDemo } from "./rxjs-demo/rxjs-demo";
import { RxjsDemo2 } from "./rxjs-demo-2/rxjs-demo-2";
import { Signals } from "./signals/signals";
import { OnPushDemo } from './on-push-demo/on-push-demo';
import { OutsideZone } from "./outside-zone/outside-zone";
import { NgForOf } from '@angular/common';
import { FormattedNamePipe } from './formatted-name-pipe';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    RouterLinkWithHref, ReactiveForm,
    RxjsDemo, RxjsDemo2, Signals, OnPushDemo,
    OutsideZone, NgForOf,
    FormattedNamePipe
  ],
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


  count: number = 0

  full_name: string = "sagar"

  changeName() {
    if(this.full_name == "sagar"){
      this.full_name = "Govind"
    }else{
      this.full_name = "sagar"
    }
  }

  changeCount() {
    this.count++;
  }


  // items = [
  //   {
  //     id: 1, name: "Govind"
  //   },
  //   {
  //     id: 2, name: "Sagar",
  //   }
  // ]

  // update() {
  //   this.items = this.items.map(x => ({ ...x }))
  //   this.items[1].id = 3
  // }

  // trackById(index: number, user: any) {
  //   return user.id
  // }

  // handleOnTextChange(value: string) {
  //   console.log(value)
  // }
}


