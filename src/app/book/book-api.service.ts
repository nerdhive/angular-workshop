import { inject, Injectable } from '@angular/core';
import { Book } from './book';
import { Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable()
export class BookApiService {
  private httpClient = inject(HttpClient);
  private baseUrl = 'http://localhost:4730/books'

  constructor() {
    console.log('created')
  }

  getAll(): Observable<Book[]> {
    return this.httpClient.get<Book[]>(this.baseUrl);
  }
}
