import { HttpClient } from '@angular/common/http';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component } from '@angular/core';
import { OnPushChild } from '../on-push-child/on-push-child';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-on-push-demo',
  imports: [OnPushChild],
  templateUrl: './on-push-demo.html',
  styleUrl: './on-push-demo.css',
})
export class OnPushDemo {

  data = { count: 0 }

  private countSubject = new BehaviorSubject<number>(0);
  count$ = this.countSubject.asObservable();

  inc() {
    this.countSubject.next(this.countSubject.value + 1)
  }
}
