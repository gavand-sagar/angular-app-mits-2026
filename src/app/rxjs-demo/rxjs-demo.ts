import { AsyncPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnDestroy } from '@angular/core';
import { filter, map, Observable, Subject, Subscription } from 'rxjs';
import { RxjsDemoService } from '../rxjs-demo';

@Component({
  selector: 'app-rxjs-demo',
  imports: [AsyncPipe],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css',
})
export class RxjsDemo {
  count$:Observable<number>;

  count2$:Observable<number>;
  constructor(public service: RxjsDemoService) {
    this.count$   = this.service.count$;

    this.count2$ = this.service.count$.pipe(filter( (x) => x % 3 == 0))
  }

  changeCounter() {
    this.service.increment()
  }
}
