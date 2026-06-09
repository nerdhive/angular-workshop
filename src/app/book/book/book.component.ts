import { Component } from '@angular/core';
import { Book } from '../book';
import { InputComponent } from '../../shared/input/input.component';
import { BookCardComponent } from '../book-card/book-card.component';
import { BookFilterPipe } from '../book-filter/book-filter.pipe';

@Component({
  selector: 'app-book',
  imports: [InputComponent, BookCardComponent, BookFilterPipe],
  templateUrl: './book.component.html',
  styleUrl: './book.component.scss'
})
export class BookComponent {
  protected books: Book[] = [
    {
      title: 'How to win friends',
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

  protected updateBookSearchTerm(input: string) {
    this.bookSearchTerm = input;
  }
}
