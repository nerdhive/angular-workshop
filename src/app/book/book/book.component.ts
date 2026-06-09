import { ChangeDetectorRef, Component, inject, input, OnDestroy, OnInit } from '@angular/core';
import { Book } from '../book';
import { InputComponent } from '../../shared/input/input.component';
import { BookCardComponent } from '../book-card/book-card.component';
import { BookFilterPipe } from '../book-filter/book-filter.pipe';
import { BookApiService } from '../book-api.service';
import { of, Subscription, switchMap } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { share, tap } from 'rxjs/operators';

@Component({
  selector: 'app-book',
  imports: [InputComponent, BookCardComponent, BookFilterPipe, AsyncPipe],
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
  private readonly cd = inject(ChangeDetectorRef);
  protected books$ = of(null).pipe(
    tap(() => (this.loading = true)),
    switchMap(() => this.bookApiService.getAll()),
    share(),
    tap(() => (this.loading = false))
  );
  protected bookSearchTerm: string = '';
  protected loading = false;

  ngOnChanges() {
    console.log('ngOnChanges', this.constructor.name);
  }
  ngDoCheck() {
    console.log('ngDoCheck', this.constructor.name);
  }
  ngAfterViewChecked() {
    console.log('ngAfterViewChecked', this.constructor.name);
  }
  ngAfterViewInit() {
    console.log('ngAfterViewInit', this.constructor.name);
  }
  ngOnDestroy() {
    console.log('ngOnDestroy', this.constructor.name);
  }

  ngOnInit(): void {
    console.log('ngOnInit', this.constructor.name);
  }

  protected navigate($event: Book) {
    console.log($event);
  }

  protected updateBookSearchTerm(input: string) {
    this.bookSearchTerm = input;
  }
}
