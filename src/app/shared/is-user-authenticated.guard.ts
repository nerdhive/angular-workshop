import { CanMatchFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { UserStateService } from './user-state.service';

export const isUserAuthenticatedGuard: CanMatchFn = (route, segments) => {
  const service = inject(UserStateService);
  const router = inject(Router);

  if (!service.loggedIn) {
    return router.createUrlTree(['/login']);
  }

    return service.loggedIn;
};
