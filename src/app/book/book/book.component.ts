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
  constructor() {
    console.log('created', this.constructor.name);
  }
  ngOnChanges() {
    console.log('ngOnChanges', this.constructor.name);
  }
  ngAfterViewInit() {
    console.log('ngAfterViewInit', this.constructor.name);
  }
  ngAfterViewChecked() {
    console.log('ngAfterViewChecked', this.constructor.name);
  }

  ngOnInit(): void {
    console.log('ngOnInit', this.constructor.name);
    this.subscription = this.bookApiService.getAll().subscribe(books => (this.books = books));
  }

  ngOnDestroy(): void {
    console.log('ngOnDestroy', this.constructor.name);
    this.subscription.unsubscribe();
  }

  protected navigate($event: Book) {
    console.log($event);
  }

  protected search($event: string) {
    this.bookSearchTerm = $event;
  }
}
