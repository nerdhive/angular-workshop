import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Store } from '@ngxs/store';
import { BookLoadAll } from '../state/book-collection.actions';

@Component({
  selector: 'app-book',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './book.component.html',
  styleUrl: './book.component.scss'
})
export class BookComponent implements OnInit {
  private store = inject(Store);

  ngOnInit() {
    this.store.dispatch(new BookLoadAll());
  }
}
