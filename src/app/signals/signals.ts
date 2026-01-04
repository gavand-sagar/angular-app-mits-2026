import { HttpClient } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, effect, EventEmitter, Input, input, model, Output, output, Signal, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-signals',
  imports: [],
  templateUrl: './signals.html',
  styleUrl: './signals.css',
  changeDetection: ChangeDetectionStrategy.Default
})
export class Signals {
  //normal variable

  // @Input()
  // count:number = 0

  count = input(0)

  age: WritableSignal<number> = signal(0)

  text = model<string>('')

  // @Output()
  // onTextChange:EventEmitter<string> = new EventEmitter()

  onTextChange = output<string>()

  constructor(private http: HttpClient) {
    effect(() => {
      this.onTextChange.emit(this.text())
    })
  }

  handleChange() {
    // this.age.update(x => x + 1);
    // this.count.update(x => x + 1);
  }
}
