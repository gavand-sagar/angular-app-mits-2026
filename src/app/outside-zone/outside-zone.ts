import { ChangeDetectorRef, Component, NgZone } from '@angular/core';

@Component({
  selector: 'app-outside-zone',
  imports: [],
  templateUrl: './outside-zone.html',
  styleUrl: './outside-zone.css',
})
export class OutsideZone {
  count: number = 0

  handleClick() {
    setInterval(() => {
      this.count++;
      console.log(this.count)
    }, 1000)

  }

  // constructor(private ch: ChangeDetectorRef, private ngZone: NgZone) {

  // }
  // handleClick() {
  //   this.ngZone.runOutsideAngular(() => {
  //     setInterval(() => {
  //       this.count++;
  //       console.log(this.count)
  //     }, 1000)
  //   })

  // }
}
