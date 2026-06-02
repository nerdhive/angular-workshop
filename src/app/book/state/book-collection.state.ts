import { Action, createSelector, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { BookCollectionStateModel } from './book-collection.model';
import { inject, Injectable } from '@angular/core';
import { BookLoadAll } from './book-collection.actions';
import { Book } from '../book';
import { BookApiService } from '../book-api.service';
import { tap } from 'rxjs';

export const BOOK_STATE_TOKEN = new StateToken<BookCollectionStateModel>('bookCollection');

@State<BookCollectionStateModel>({
  name: BOOK_STATE_TOKEN,
  defaults: {
    entities: []
  }
})
@Injectable()
export class BookCollectionState {
  private readonly service = inject(BookApiService);

  @Action(BookLoadAll)
  loadAll(ctx: StateContext<BookCollectionStateModel>) {
    return this.service.getAll().pipe(
      tap((books) => {
        ctx.patchState({
          entities: books
        })
      })
    );
  }

  @Selector()
  static entities(state: BookCollectionStateModel) {
    return state.entities;
  }

  static entity(isbn: string) {
    return createSelector([BookCollectionState.entities], (books: Book[]) => {
      return books.find(entity => entity.isbn === isbn);
    });
  }
}
