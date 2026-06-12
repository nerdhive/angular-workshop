import { Injectable } from '@angular/core';
import { Action, createSelector, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { BookCollectionStateModel } from './book-collection.model';
import { Book } from '../book';
import { BookLoadAll } from './book-collection.actions';

const books: Book[] = [
  {
    title: 'Java Web Scraping Handbook v2',
    isbn: '1001606140805',
    abstract:
      'Web scraping or crawling is the art of fetching data from a third party website by downloading and parsing the HTML code to extract the data you want. It can be hard. From bad HTML code to heavy Javascript use and anti-bot techniques, it is often tricky. Lots of companies use it to obtain knowledge ...',
    author: 'Kevin Sahin',
    cover: 'http://localhost:4730/covers/1001606140805.png'
  },
  {
    title: 'Hacking Exposed Web 2.0',
    isbn: '9780071494618',
    abstract:
      'Protect your Web 2.0 architecture against the latest wave of cybercrime using expert tactics from Internet security professionals. Hacking Exposed Web 2.0 shows how hackers perform reconnaissance, choose their entry point, and attack Web 2.0 - based services, and reveals detailed countermeasures and...',
    author: 'Rich Cannings, Himanshu Dwivedi, Zane Lackey',
    cover: 'http://localhost:4730/covers/9780071494618.png'
  },
  {
    title: 'Hacking Exposed Web Applications, 3rd Edition',
    isbn: '9780071740647',
    abstract:
      "Protect your Web applications from malicious attacks by mastering the weapons and thought processes of today's hacker. Written by recognized security practitioners and thought leaders, Hacking Exposed Web Applications, Third Edition is fully updated to cover new infiltration methods and countermeasu...",
    author: 'Joel Scambray, Vincent Liu, Caleb Sima',
    cover: 'http://localhost:4730/covers/9780071740647.png'
  }
];

export const BOOK_COLLECTION_STATE = new StateToken<BookCollectionStateModel>('bookCollection');

@State<BookCollectionStateModel>({
  name: BOOK_COLLECTION_STATE,
  defaults: {
    entities: []
  }
})
@Injectable()
export class BookCollectionState {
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
    const state = ctx.getState();
    ctx.setState({
      ...state,
      entities: books
    });
  }
}
