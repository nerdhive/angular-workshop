import { Component, input, output } from '@angular/core';
import { Book } from '../book';

@Component({
  selector: 'app-book-card',
  imports: [],
  templateUrl: './book-card.component.html',
  styleUrl: './book-card.component.scss'
})
export class BookCardComponent {
  customStyle= {
    color: 'red',
    fontSize: '20px'
  };

  content = input.required<Book>();
  detailClick = output<Book>();

  protected handleDetailClick(event: PointerEvent) {
    console.log(event);
    event.preventDefault()
    this.detailClick.emit(this.content());
  }
}
