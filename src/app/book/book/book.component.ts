import { Component } from '@angular/core';
import { BookCardComponent } from '../book-card/book-card.component';
import { BookFilterPipe } from '../book-filter/book-filter.pipe';
import { InputComponent } from '../../shared/input/input.component';
import { Book } from '../book';

@Component({
  selector: 'app-book',
  imports: [BookCardComponent, BookFilterPipe, InputComponent],
  templateUrl: './book.component.html',
  styleUrl: './book.component.scss'
})
export class BookComponent {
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
