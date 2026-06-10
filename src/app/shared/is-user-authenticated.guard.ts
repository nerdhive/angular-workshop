import { CanMatchFn } from '@angular/router';
import { inject } from '@angular/core';
import { UserStateService } from './user-state.service';

export const isUserAuthenticatedGuard: CanMatchFn = (route, segments) => {
  const service = inject(UserStateService);
  return service.loggedIn;
};
