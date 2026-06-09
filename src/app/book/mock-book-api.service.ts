import { Injectable } from '@angular/core';
import { Book } from './book';
import { Observable, of } from 'rxjs';

@Injectable()
export class MockBookApiService {
  private books: Book[] = [
    {
      isbn: '1',
      cover: '',
      title: 'How to win friends',
      author: 'Dale Carnegie',
      abstract: 'How to Win Friends and Influence ...'
    },
    {
      isbn: '2',
      cover: '',
      title: 'The Willpower Instinct: How Self-Control Works ...',
      author: 'Kelly McGonigal',
      abstract: 'Based on Stanford University ...'
    },
    {
      isbn: '3',
      cover: '',
      author: 'Simon Sinek',
      title: 'Start with WHY',
      abstract: "START WITH WHY shows that the leaders who've ..."
    }
  ];

  constructor() {
    console.log('BookApiService created');
  }

  getAll(): Observable<Book[]> {
    return of(this.books);
  }
}
