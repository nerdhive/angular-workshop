import { Component } from '@angular/core';
import { BookCardComponent } from './book-card/book-card.component';
import { Book } from './book';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  imports: [BookCardComponent],
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Generali!';
  protected book: Book = {
    title: 'How to win friends',
    author: 'Dale Carnegie',
    abstract: 'In this book ...'
  };

  protected navigate($event: Book) {
    console.log($event);
  }
}
