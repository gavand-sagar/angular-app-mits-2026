import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RxjsDemoService {
    // from service 
  private countSubject: BehaviorSubject<number> = new BehaviorSubject<number>(0) // Main observable INFO
  count$:Observable<number>;

  constructor(){
    this.count$ = this.countSubject.asObservable();
  }

  increment(){
    const oldValue = this.countSubject.value;
    this.countSubject.next(oldValue + 1)
  }

}
