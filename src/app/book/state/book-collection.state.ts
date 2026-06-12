import { inject, Injectable } from '@angular/core';
import { Action, createSelector, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { BookCollectionStateModel } from './book-collection.model';
import { Book } from '../book';
import { BookLoadAll, NewBookCreate } from './book-collection.actions';
import { BookApiService } from '../book-api.service';
import { tap } from 'rxjs/operators';
import { append, patch } from '@ngxs/store/operators';

export const BOOK_COLLECTION_STATE = new StateToken<BookCollectionStateModel>('bookCollection');

@State<BookCollectionStateModel>({
  name: BOOK_COLLECTION_STATE,
  defaults: {
    entities: []
  }
})
@Injectable()
export class BookCollectionState {
  private bookApiService = inject(BookApiService);

  @Selector()
  static entities(state: BookCollectionStateModel) {
    return state.entities;
  }

  static entity(isbn: string) {
    return createSelector([BookCollectionState.entities], (books: Book[]) => {
      return books.find(entity => entity.isbn === isbn);
    });
  }

  @Action(BookLoadAll)
  loadAll(ctx: StateContext<BookCollectionStateModel>) {
    return this.bookApiService.getAll().pipe(
      tap(books => {
        ctx.patchState({
          entities: books
        });
      })
    );
  }

  @Action(NewBookCreate)
  create(ctx: StateContext<BookCollectionStateModel>, action: NewBookCreate) {
    return this.bookApiService.createBook(action.book).pipe(
      tap(book => {
        ctx.setState(
          patch({
            entities: append([book])
          })
        );
      })
    );
  }
}
