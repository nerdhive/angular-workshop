import { inject, Injectable } from '@angular/core';
import { Book } from './book';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable()
export class BookApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:4730/books/';

  getAll(): Observable<Book[]> {
    return this.http.get<Book[]>(this.baseUrl);
  }
}
