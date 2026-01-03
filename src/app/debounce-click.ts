import { Directive, EventEmitter, HostListener, Input, Output } from '@angular/core';

@Directive({
  selector: '[appDebounceClick]',
})
export class DebounceClick {

  @Input()
  appDebounceClick:number = 500;

  @Output()
  debouceClick: EventEmitter<void> = new EventEmitter();

  timer: any = null;

  constructor() { }

  @HostListener('click')
  handleClick() {
    
    if (this.timer) {
      clearTimeout(this.timer)
    }
    this.timer = setTimeout(() => {
      this.debouceClick.emit()
    },this.appDebounceClick)
  }

}
