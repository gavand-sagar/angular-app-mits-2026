import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-on-push-child',
  imports: [AsyncPipe],
  templateUrl: './on-push-child.html',
  styleUrl: './on-push-child.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OnPushChild {
  @Input()
  data!: Observable<number>;
  constructor(private ch:ChangeDetectorRef) {
    this.ch.detach()
  }
}
