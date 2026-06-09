import { Component, inject } from '@angular/core';
import { Book } from '../book';
import { InputComponent } from '../../shared/input/input.component';
import { BookCardComponent } from '../book-card/book-card.component';
import { BookFilterPipe } from '../book-filter/book-filter.pipe';
import { BookApiService } from '../book-api.service';

@Component({
  selector: 'app-book',
  imports: [InputComponent, BookCardComponent, BookFilterPipe],
  templateUrl: './book.component.html',
  styleUrl: './book.component.scss',
  providers: [
    {
      provide: BookApiService,
      useClass: BookApiService
    }
  ]
})
export class BookComponent {
  private readonly bookApiService = inject(BookApiService);
  protected books: Book[] = [];
  protected bookSearchTerm: string = '';

  constructor() {
    this.bookApiService.getAll().subscribe({
      next: booksFromApi => {
        this.books = booksFromApi;
      }
    });
  }

  protected navigate($event: Book) {
    console.log($event);
  }

  protected updateBookSearchTerm(input: string) {
    this.bookSearchTerm = input;
  }
}
