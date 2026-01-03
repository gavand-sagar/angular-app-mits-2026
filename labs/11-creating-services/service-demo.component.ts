import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService, User } from './user.service';

@Component({
  selector: 'app-service-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './service-demo.component.html',
  styleUrl: './service-demo.component.css'
})
export class ServiceDemoComponent implements OnInit {
  users: User[] = [];
  selectedUser: User | null = null;

  // Service is injected via constructor
  constructor(private userService: UserService) {
    console.log('ServiceDemoComponent created');
    console.log('UserService injected:', this.userService);
  }

  // Initialize component data using service
  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.users = this.userService.getUsers();
  }

  selectUser(user: User): void {
    this.selectedUser = user;
  }

  addNewUser(): void {
    const newUser: User = {
      id: this.users.length + 1,
      name: `User ${this.users.length + 1}`,
      email: `user${this.users.length + 1}@example.com`
    };
    this.userService.addUser(newUser);
    this.loadUsers();
  }
}

