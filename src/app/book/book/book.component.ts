import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { BookCardComponent } from '../book-card/book-card.component';
import { BookFilterPipe } from '../book-filter/book-filter.pipe';
import { InputComponent } from '../../shared/input/input.component';
import { Book } from '../book';
import { BookApiService } from '../book-api.service';
import { Subscription } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';

@Component({
  selector: 'app-book',
  imports: [BookCardComponent, BookFilterPipe, InputComponent, AsyncPipe],
  templateUrl: './book.component.html',
  styleUrl: './book.component.scss',
  providers: [BookApiService]
})
export class BookComponent {
  private bookApiService = inject(BookApiService);
  private router = inject(Router);
  protected books = toSignal(this.bookApiService.getAll(), {
    initialValue: []
  });
  protected bookSearchTerm: string = '';
  constructor() {
    console.log('created', this.constructor.name);
  }
  ngOnInit() {
    console.log('ngOnInit', this.constructor.name);
  }
  ngOnDestroy() {
    console.log('ngOnDestroy', this.constructor.name);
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

  protected navigate($event: Book) {
    console.log($event);
    this.router.navigate(['/books/detail', $event.isbn]);
  }

  protected search($event: string) {
    this.bookSearchTerm = $event;
  }
}
