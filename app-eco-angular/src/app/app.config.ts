import {
  ApplicationConfig,
  provideZoneChangeDetection
} from '@angular/core';

import { provideRouter } from '@angular/router';

import {
  provideHttpClient,
  withInterceptors
} from '@angular/common/http';

import {
  provideKeycloak,
  createInterceptorCondition,
  IncludeBearerTokenCondition,
  includeBearerTokenInterceptor,
  INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG
} from 'keycloak-angular';

import { routes } from './app.routes';

const apiCondition =
  createInterceptorCondition<IncludeBearerTokenCondition>({
    urlPattern: /^http:\/\/localhost:8082\/api\/.*$/i
  });

export const appConfig: ApplicationConfig = {
  providers: [

    provideKeycloak({
      config: {
        url: 'http://localhost:8080',
        realm: 'eco-app-realm',
        clientId: 'eco-app-client'
      },
      initOptions: {
        onLoad: 'login-required'
      }
    }),

    {
      provide: INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG,
      useValue: [apiCondition]
    },

    provideHttpClient(
      withInterceptors([includeBearerTokenInterceptor])
    ),

    provideZoneChangeDetection({
      eventCoalescing: true
    }),

    provideRouter(routes)
  ]
};