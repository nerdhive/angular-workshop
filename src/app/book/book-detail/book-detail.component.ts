import { ChangeDetectorRef, Component, inject, Injector, input, Signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BookApiService } from '../book-api.service';
import { Book } from '../book';
import { switchMap } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { BookCardComponent } from '../book-card/book-card.component';
import { map } from 'rxjs/operators';
import { BookCollectionState } from '../state/book-collection.state';
import { Store } from '@ngxs/store';

@Component({
  selector: 'app-book-detail',
  imports: [BookCardComponent],
  templateUrl: './book-detail.component.html',
  styleUrl: './book-detail.component.scss'
})
export class BookDetailComponent {
  bookSignal = input.required<Book>({ alias: 'book' });
  // private readonly route = inject(ActivatedRoute);
  // private readonly bookApiService = inject(BookApiService);
  // private readonly injector = inject(Injector);

  // private readonly route = inject(ActivatedRoute);
  // private readonly store = inject(Store);
  //
  // // Variante ohne resolve guard
  // book = toSignal(
  //   this.route.params.pipe(
  //     map(params => this.store.selectSnapshot(BookCollectionState.entity(params['isbn'])))
  //   )
  // );

  protected customStyle = {
    color: 'red',
    fontSize: '30px'
  };

  // bookSignal = toSignal(
  //   this.route.params.pipe(switchMap(params => this.bookApiService.getBookByIsbn(params['isbn']))), {
  //     injector: this.injector,
  //   }
  // );

  // book$ = this.route.params.pipe(
  //   switchMap(params => this.bookApiService.getBookByIsbn(params['isbn']))
  // );

  ngOnInit() {
    // this.route.params
    //   .pipe(switchMap(params => this.bookApiService.getBookByIsbn(params['isbn'])))
    //   .subscribe(book => {
    //     this.book = book;
    //     this.cd.detectChanges();
    //   });
    // this.route.params.subscribe(params => {
    //   console.log(params['isbn']);
    //   const isbn = params['isbn'];
    //   this.bookApiService.getBookByIsbn(isbn).subscribe(book => {
    //     this.book = book;
    //     this.cd.detectChanges();
    //   });
    // });
  }
}
