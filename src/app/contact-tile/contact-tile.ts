import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
@Component({
  selector: 'app-contact-tile',
  imports: [CommonModule],
  templateUrl: './contact-tile.html',
  styleUrl: './contact-tile.css',
})
export class ContactTile {
  @Input() // parent can feed this value
  name: string = ''

  flag: boolean = false

  getInitials(): string {
    if (this.name.length > 0) {
      return this.name[0]
    }
    return '--'
  }

  handleClick() {
    this.flag = !this.flag
  }

  getClassName(): string {
    if (this.flag) {
      return 'red'
    } else {
      return 'gray'
    }
  }
}
