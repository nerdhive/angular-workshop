import { CanMatchFn, RedirectCommand, Router } from '@angular/router';
import { UserStateService } from './user-state.service';
import { inject } from '@angular/core';

export const isUserAuthenticatedGuard: CanMatchFn = (route, segments) => {
  const service = inject(UserStateService);

  if (!service.loggedIn) {
    const router = inject(Router);
    return new RedirectCommand(router.createUrlTree(['/login']));
  }

  return service.loggedIn;
};
