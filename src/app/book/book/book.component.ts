import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Store } from '@ngxs/store';
import { BookLoadAll } from '../state/book-collection.actions';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-book',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './book.component.html',
  styleUrl: './book.component.scss'
})
export class BookComponent implements OnInit {
  private store = inject(Store);
  private snackbar = inject(MatSnackBar);

  ngOnInit() {
    this.store.dispatch(new BookLoadAll()).subscribe(
      () => {
        console.log('Books loaded');
        this.snackbar.open('Books loaded', 'OK');
      }
    );
  }
}
