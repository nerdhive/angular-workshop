import { Component, inject } from '@angular/core';
import { BookComponent } from './book/book/book.component';
import { BookApiService } from './book/book-api.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  imports: [BookComponent],
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'Generali!';
}
