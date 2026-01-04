import { Component } from '@angular/core';
import { RxjsDemoService } from '../rxjs-demo';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-rxjs-demo-2',
  imports: [AsyncPipe],
  templateUrl: './rxjs-demo-2.html',
  styleUrl: './rxjs-demo-2.css',
})
export class RxjsDemo2 {
  count$:Observable<number>;
  constructor(public service:RxjsDemoService){
    this.count$ = this.service.count$;
  }
}
