import { ResolveFn } from '@angular/router';
import { Book } from './book';
import { inject } from '@angular/core';
import { BookApiService } from './book-api.service';
import { Store } from '@ngxs/store';
import { BookCollectionState } from './state/book-collection.state';

export const bookResolveGuard: ResolveFn<Book | null> = (route) => {
  const isbn = route.params['isbn'];

  const store = inject(Store);
  const book = store.selectSnapshot(BookCollectionState.entity(isbn));

  if (!book) {
    return null;
  }

  return book;
};
