import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { BROWSER_STORAGE } from '../storage';

export const jwtInterceptor: HttpInterceptorFn = (request, next) => {
  const storage = inject(BROWSER_STORAGE);
  const token = storage.getItem('travlr-token');

  const isTripAPI =
    request.url === 'http://localhost:3000/api/trips' ||
    request.url.startsWith('http://localhost:3000/api/trips/');

  if (token && isTripAPI && request.method !== 'GET') {
    request = request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(request);
};
