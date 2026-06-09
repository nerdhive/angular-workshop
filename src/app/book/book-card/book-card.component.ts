import { Component, inject, input, output } from '@angular/core';
import { Book } from '../book';
import { BookApiService } from '../book-api.service';

@Component({
  selector: 'app-book-card',
  imports: [],
  templateUrl: './book-card.component.html',
  styleUrl: './book-card.component.scss',
})
export class BookCardComponent {
  protected customStyle = {
    color: 'red',
    fontSize: '30px'
  };

  content = input.required<Book>();
  detailClicked = output<Book>();

  protected handleDetailClick(event: PointerEvent) {
    console.log('Detail clicked', event);

    event.preventDefault();

    this.detailClicked.emit(this.content());
  }
}
