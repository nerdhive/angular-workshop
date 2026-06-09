import { Component, inject, input, OnDestroy, OnInit } from '@angular/core';
import { Book } from '../book';
import { InputComponent } from '../../shared/input/input.component';
import { BookCardComponent } from '../book-card/book-card.component';
import { BookFilterPipe } from '../book-filter/book-filter.pipe';
import { BookApiService } from '../book-api.service';
import { Subscription } from 'rxjs';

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
export class BookComponent implements OnInit, OnDestroy {
  private readonly bookApiService = inject(BookApiService);
  protected books: Book[] = [];
  protected bookSearchTerm: string = '';
  private subscription = Subscription.EMPTY;

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  ngOnInit(): void {
    this.subscription = this.bookApiService.getAll().subscribe({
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
