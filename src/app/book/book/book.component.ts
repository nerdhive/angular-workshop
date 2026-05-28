import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { BookCardComponent } from '../book-card/book-card.component';
import { BookFilterPipe } from '../book-filter/book-filter.pipe';
import { InputComponent } from '../../shared/input/input.component';
import { Book } from '../book';
import { BookApiService } from '../book-api.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-book',
  imports: [BookCardComponent, BookFilterPipe, InputComponent],
  templateUrl: './book.component.html',
  styleUrl: './book.component.scss',
  providers: [BookApiService]
})
export class BookComponent implements OnInit, OnDestroy {
  private bookApiService = inject(BookApiService);
  books: Book[] = [];
  protected bookSearchTerm: string = '';
  protected subscription = Subscription.EMPTY;

  ngOnInit(): void {
    this.subscription = this.bookApiService.getAll().subscribe(books => (this.books = books));
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  protected navigate($event: Book) {
    console.log($event);
  }

  protected search($event: string) {
    this.bookSearchTerm = $event;
  }
}
