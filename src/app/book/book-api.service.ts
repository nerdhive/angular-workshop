import { inject, Injectable } from '@angular/core';
import { Book } from './book';
import { catchError, delay, map, Observable, of, share, tap, throwError } from 'rxjs';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';

@Injectable()
export class BookApiService {
  private httpClient = inject(HttpClient);
  private baseUrl = 'http://localhost:4730/books';

  constructor() {
    console.log('created');
  }

  getAll(): Observable<Book[]> {
    console.log('getAll');
    return this.httpClient.get<Book[]>(this.baseUrl).pipe(
      //map(books => books.slice(0, 3)),
      tap(books => console.log('loaded', books))
    );
  }

  getBookByIsbn(isbn: string): Observable<Book> {
    console.log('getAll');
    return this.httpClient.get<Book>(`${this.baseUrl}/${isbn}`).pipe(
      //delay(2_000),
      // catchError(err => {
      //   if (err instanceof HttpErrorResponse && err.status === 404) {
      //     return of(null);
      //   }
      //   return throwError(() => err);
      // })
    );
  }

  createBook(book: Book): Observable<Book> {
    return this.httpClient.post<Book>(this.baseUrl, book);
  }

  updateBook(isbn: string, updatedBook: Partial<Book>) {
    return this.httpClient.patch<Book>(`${this.baseUrl}/${isbn}`, updatedBook);
  }
}
