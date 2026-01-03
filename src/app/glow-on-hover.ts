import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[glowColor]',
})
export class GlowOnHover {

  @Input()
  glowColor:string = 'transparent'

  constructor(private el: ElementRef) {
    this.el.nativeElement.style.borderRadius = '5px'
    this.el.nativeElement.style.padding = '5px'
  }

  @HostListener('mouseenter')
  handleMouseEnter() {
    this.el.nativeElement.style.boxShadow = `0 0 5px -1px ${this.glowColor}`
  }

  @HostListener('mouseleave')
  handleMouseLeave() {
    this.el.nativeElement.style.boxShadow = 'none'
  }

}
