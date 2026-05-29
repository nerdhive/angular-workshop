import { ResolveFn } from '@angular/router';
import { Book } from './book';
import { inject } from '@angular/core';
import { BookApiService } from './book-api.service';

export const bookResolveGuard: ResolveFn<Book | null> = (route) => {
  const bookApi = inject(BookApiService);
  const isbn = route.params['isbn'];

  return bookApi.getBookByIsbn(isbn);
};
