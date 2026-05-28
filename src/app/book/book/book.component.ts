import { Component, inject } from '@angular/core';
import { BookCardComponent } from '../book-card/book-card.component';
import { BookFilterPipe } from '../book-filter/book-filter.pipe';
import { InputComponent } from '../../shared/input/input.component';
import { Book } from '../book';
import { BookApiService } from '../book-api.service';

@Component({
  selector: 'app-book',
  imports: [BookCardComponent, BookFilterPipe, InputComponent],
  templateUrl: './book.component.html',
  styleUrl: './book.component.scss',
  providers: [BookApiService]
})
export class BookComponent {
  private bookApiService = inject(BookApiService);
  books: Book[] = [];
  protected bookSearchTerm: string = '';

  constructor() {
    this.bookApiService.getAll().subscribe(
      books => this.books = books
    );
    this.bookApiService.getAll().subscribe({
      next: books => (this.books = books)
    });
  }

  protected navigate($event: Book) {
    console.log($event);
  }

  protected search($event: string) {
    this.bookSearchTerm = $event;
  }
}
