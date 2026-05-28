import { inject, Injectable } from '@angular/core';
import { Book } from './book';
import { map, Observable, of, share, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable()
export class BookApiService {
  private httpClient = inject(HttpClient);
  private baseUrl = 'http://localhost:4730/books'

  constructor() {
    console.log('created')
  }

  getAll(): Observable<Book[]> {
    console.log('getAll')
    return this.httpClient.get<Book[]>(this.baseUrl).pipe(
      map(books => books.slice(0, 3)),
      tap(books => console.log('loaded', books)),
      share()
    );
  }
}
