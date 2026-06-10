import { ActivatedRouteSnapshot, ResolveFn, RouterStateSnapshot } from '@angular/router';
import { Book } from './book';
import { inject } from '@angular/core';
import { BookApiService } from './book-api.service';

export const bookResolveGuard: ResolveFn<Book> = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const bookApiService = inject(BookApiService);

  return bookApiService.getBookByIsbn(route.params['isbn']);
}
