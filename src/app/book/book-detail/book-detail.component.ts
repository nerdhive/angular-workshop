import {
  ChangeDetectorRef,
  Component,
  computed,
  inject,
  input,
  Signal,
  signal
} from '@angular/core';
import { ActivatedRoute, Params, RouterLink } from '@angular/router';
import { BookApiService } from '../book-api.service';
import { Book } from '../book';
import { filter, map, switchMap, tap } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { Store } from '@ngxs/store';
import { BookCollectionState } from '../state/book-collection.state';

@Component({
  selector: 'app-book-detail',
  imports: [RouterLink],
  templateUrl: './book-detail.component.html',
  styleUrl: './book-detail.component.scss'
})
export class BookDetailComponent {
  // private store = inject(Store);
  // private readonly route = inject(ActivatedRoute);
  //
  // protected isbnSignal = toSignal(
  //   this.route.params.pipe(
  //     map(params => params['isbn'] as string)),
  //   {
  //     initialValue: ''
  //   }
  // );
  // protected bookSignal2 = computed(() => {
  //   this.store.selectSnapshot(BookCollectionState.entity(this.isbnSignal()));
  // });
  //
  // public bookSignal = toSignal(
  //   this.route.params.pipe(
  //     map(params => params['isbn']),
  //     map(isbn => this.store.selectSnapshot(BookCollectionState.entity(isbn)))
  //   )
  // );

  public bookSignal = input.required<Book>({ alias: 'book' });
  //
  // public bookSignal: Signal<Book | null> = toSignal(inject(ActivatedRoute).data.pipe(
  //   map(data => data['book'])
  // ), {initialValue: null});
  // private readonly route = inject(ActivatedRoute);
  // private readonly bookApi = inject(BookApiService);
  // private readonly cd = inject(ChangeDetectorRef);
  // protected book: Book | null = null;
  // protected loading = signal(false);
  //
  // public bookSignal = toSignal(
  //   this.route.params.pipe(
  //     tap(() => (this.loading.set(true))),
  //     map(params => params['isbn']),
  //     switchMap(isbn => this.bookApi.getBookByIsbn(isbn)),
  //     tap(() => (this.loading.set(false))),
  //   ),
  //   {
  //     initialValue: null
  //   }
  // );
  //
  // ngOnInit() {
  //   // this.route.params
  //   //   .pipe(
  //   //     tap(() => (this.loading.set(true))),
  //   //     map(params => params['isbn']),
  //   //     switchMap(isbn => this.bookApi.getBookByIsbn(isbn))
  //   //   )
  //   //   .subscribe(book => {
  //   //     this.loading.set(false);
  //   //     this.book = book;
  //   //     this.cd.markForCheck();
  //   //   });
  //   // this.route.params.subscribe(params => {
  //   //   const isbn = params['isbn'];
  //   //   this.loading.set(true);
  //   //   this.bookApi.getBookByIsbn(isbn).subscribe({
  //   //     next: book => {
  //   //       this.book = book;
  //   //       this.loading.set(false);
  //   //       this.cd.markForCheck();
  //   //     }
  //   //     // error: err => {
  //   //     //   debugger;
  //   //     //   this.loading = false;
  //   //     //   this.cd.markForCheck();
  //   //     // }
  //   //   });
  //   // });
  // }
}
