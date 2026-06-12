import {
  ActivatedRoute,
  ActivatedRouteSnapshot,
  RedirectCommand,
  ResolveFn,
  Router,
  RouterStateSnapshot
} from '@angular/router';
import { Book } from './book';
import { inject } from '@angular/core';
import { BookApiService } from './book-api.service';
import { Store } from '@ngxs/store';
import { BookCollectionState } from './state/book-collection.state';

export const bookResolveGuard: ResolveFn<Book> = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const store = inject(Store);
  const router = inject(Router);

  const book = store.selectSnapshot(BookCollectionState.entity(route.params['isbn']));
  if (!book) {
    return new RedirectCommand(router.createUrlTree(['/books']));
  }

  return book;
}
