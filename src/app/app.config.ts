import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { API_URL, USER_SETTING } from '../common';
import { email } from '@angular/forms/signals';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    {
      provide:API_URL,
      useValue:'Global Setting'
    },
    {
      provide:USER_SETTING,
      useValue: {
          username:'Sagar',
          email:"gavand.sagar.s@gmail.com"
      }
    }
  ]
};
