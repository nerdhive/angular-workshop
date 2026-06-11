import { inject, Injectable } from '@angular/core';
import { Book } from './book';
import { catchError, delay, Observable, of, throwError } from 'rxjs';
import { map, tap, share } from 'rxjs/operators';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';

@Injectable()
export class BookApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:4730/books/';

  getAll(): Observable<Book[]> {
    return this.http.get<Book[]>(this.baseUrl).pipe(
      map(books => books.slice(0, 3)),
      tap(() => console.log('Books fetched')),
      share(),
      delay(2_000)
    );
  }

  getBookByIsbn(isbn: string): Observable<Book> {
    return this.http.get<Book>(`${this.baseUrl}${isbn}`).pipe(delay(2_000));
  }

  getBookOrNullByIsbn(isbn: string): Observable<Book | null> {
    return this.http.get<Book>(`${this.baseUrl}${isbn}`).pipe(
      delay(2_000),
      catchError((err) => {
        if (err instanceof HttpErrorResponse && err.status === 404) {
          return of(null);
        }
        return throwError(() => err);
      })
    );
  }

  createBook(book: Book): Observable<Book> {
    return this.http.post<Book>(this.baseUrl, book).pipe(delay(2_000));
  }

  updateBook(book: Partial<Book>, isbn: string): Observable<Book> {
    return this.http
      .put<Book>(`${this.baseUrl}${isbn}`, {
        ...book,
        isbn
      })
      .pipe(delay(2_000));
  }
}
