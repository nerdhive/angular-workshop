import { Injectable } from '@angular/core';
import { Book } from './book';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MockBookApiService {
  private books: Book[] = [
    {
      title: 'How to win friends',
      author: 'Dale Carnegie',
      abstract: 'In this book ...',
      isbn: '1',
      cover: ''
    },
    {
      title: 'How to win friends v2',
      author: 'Dale Carnegie',
      abstract: 'How to Win Friends and Influence ...',
      isbn: '1',
      cover: ''
    },
    {
      title: 'The Willpower Instinct: How Self-Control Works ...',
      author: 'Kelly McGonigal',
      abstract: 'Based on Stanford University ...',
      isbn: '1',
      cover: ''
    },
    {
      author: 'Simon Sinek',
      title: 'Start with WHY',
      abstract: "START WITH WHY shows that the leaders who've ...",
      isbn: '1',
      cover: ''
    }
  ];

  getAll(): Observable<Book[]> {
    return of(this.books);
  }
}
