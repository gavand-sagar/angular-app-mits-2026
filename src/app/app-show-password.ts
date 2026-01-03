import { Directive, ElementRef, EventEmitter, HostListener, Input, Output } from '@angular/core';

@Directive({
  selector: '[appShowPassword]',
})
export class AppShowPassword {

  @Input()
  targetValue!: HTMLInputElement;

  @Output()
  trippleClick:EventEmitter<void> = new EventEmitter();

  @Output()
  ctrlClick:EventEmitter<void> = new EventEmitter();

  isVisible:boolean = false;
  
  constructor(private el:ElementRef) { 
    
  }

  @HostListener('click')
  handleClick(){
    this.isVisible = !this.isVisible;

    this.targetValue.type = this.isVisible ? 'text' : 'password';

    this.el.nativeElement.innerText = this.isVisible ? 'Hide' : 'Show'
    // this.el.nativeElement.style.color = 'red'
  }

}
