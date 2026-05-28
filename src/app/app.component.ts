import { Component } from '@angular/core';
import { BookCardComponent } from './book-card/book-card.component';
import { Book } from './book';
import { BookFilterPipe } from './book-filter/book-filter.pipe';
import { InputComponent } from './input/input.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  imports: [BookCardComponent, BookFilterPipe, InputComponent],
  styleUrl: './app.component.scss'
})
export class AppComponent {
  books: Book[] = [
    {
      title: 'How to win friends',
      author: 'Dale Carnegie',
      abstract: 'In this book ...'
    },
    {
      title: 'How to win friends v2',
      author: 'Dale Carnegie',
      abstract: 'How to Win Friends and Influence ...'
    },
    {
      title: 'The Willpower Instinct: How Self-Control Works ...',
      author: 'Kelly McGonigal',
      abstract: 'Based on Stanford University ...'
    },
    {
      author: 'Simon Sinek',
      title: 'Start with WHY',
      abstract: "START WITH WHY shows that the leaders who've ..."
    }
  ];
  protected bookSearchTerm: string = '';

  protected navigate($event: Book) {
    console.log($event);
  }

  protected search($event: string) {
    this.bookSearchTerm = $event;
  }
}
