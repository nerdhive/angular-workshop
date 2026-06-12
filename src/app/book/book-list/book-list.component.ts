import {
  Component,
  effect,
  inject,
  OnDestroy,
  OnInit,
  signal
} from '@angular/core';
import { Book } from '../book';
import { InputComponent } from '../../shared/input/input.component';
import { BookCardComponent } from '../book-card/book-card.component';
import { BookFilterPipe } from '../book-filter/book-filter.pipe';
import { BookApiService } from '../book-api.service';
import { tap } from 'rxjs/operators';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { BookCollectionState } from '../state/book-collection.state';

@Component({
  selector: 'app-book',
  imports: [InputComponent, BookCardComponent, BookFilterPipe],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.scss',
  // providers: [
  //   {
  //     provide: BookApiService,
  //     useClass: BookApiService
  //   }
  // ]
})
export class BookListComponent implements OnInit, OnDestroy {
  private readonly router = inject(Router);
  private readonly store = inject(Store);
  protected books = this.store.selectSignal(BookCollectionState.entities);
  protected bookSearchTerm: string = '';
  protected loading = signal(true);

  constructor() {
    effect(() => {
      console.log('Geladene Bücher', this.books().length);
    });
  }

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
    this.router.navigate(['/books/detail', $event.isbn]);
  }

  protected updateBookSearchTerm(input: string) {
    this.bookSearchTerm = input;
  }
}
