import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BookApiService } from '../book-api.service';

@Component({
  selector: 'app-book',
  imports: [RouterOutlet],
  templateUrl: './book.component.html',
  styleUrl: './book.component.scss',
})
export class BookComponent {}
