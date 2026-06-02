import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngxs/store';
import { BookLoadAll, BookLoadFavorites } from '../state/book-collection.actions';

@Component({
  selector: 'app-book',
  imports: [RouterOutlet],
  templateUrl: './book.component.html',
  styleUrl: './book.component.scss'
})
export class BookComponent {
  private readonly store = inject(Store);

  ngOnInit() {
    this.store.dispatch([new BookLoadAll(), new BookLoadFavorites()]);
  }
}
