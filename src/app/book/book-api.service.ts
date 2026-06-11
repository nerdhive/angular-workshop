import { inject, Injectable } from '@angular/core';
import { Book } from './book';
import { delay, Observable, of, throwError } from 'rxjs';
import { map, tap, share } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';

@Injectable()
export class BookApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:4730/books/';

  getAll(): Observable<Book[]> {
    return this.http.get<Book[]>(this.baseUrl)
      .pipe(
        map(books => books.slice(0, 3)),
        tap(() => console.log('Books fetched')),
                share(),
        delay(2_000)
      );
  }

  getBookByIsbn(isbn: string): Observable<Book> {
    return this.http.get<Book>(`${this.baseUrl}${isbn}`).pipe(delay(2_000));
  }

  createBook(book: Book): Observable<Book> {
    return this.http.post<Book>(this.baseUrl, book).pipe(delay(2_000));
  }
}
