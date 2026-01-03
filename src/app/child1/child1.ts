import { Component, Inject, NgModule } from '@angular/core';
import { Users } from '../users';
import { API_URL, USER_SETTING, UserSetting } from '../../common';

@Component({
  selector: 'app-child1',
  imports: [],
  providers: [Users,
    // {
    //   provide:API_URL,
    //   useValue:'Local Setting'
    // }
  ],
  templateUrl: './child1.html',
  styleUrl: './child1.css',
})
export class Child1 {
  constructor(public service: Users, 
      @Inject(API_URL) public api_url: string,
      @Inject(USER_SETTING) public user_settings:UserSetting
  ) {

  }
}