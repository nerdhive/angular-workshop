import { Component, inject, signal } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { Book } from '../book';
import { BookApiService } from '../book-api.service';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { validAuthorName } from '../validators/validAuthorName';
import { uniqueIsbn } from '../validators/unique-isbn.validator';
import { Store } from '@ngxs/store';
import { NewBookState } from '../state/new-book.state';
import { NewBookSelectStep } from '../state/new-book.actions';
import { NewBookStep } from '../state/new-book.model';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { BookNewInfoComponent } from '../book-new-info/book-new-info.component';
import { BookNewPriceComponent } from '../book-new-price/book-new-price.component';

@Component({
  selector: 'app-book-new',
  imports: [
    ReactiveFormsModule,
    MatButtonToggleGroup,
    MatButtonToggle,
    BookNewInfoComponent,
    BookNewPriceComponent
  ],
  templateUrl: './book-new.component.html',
  styleUrl: './book-new.component.scss'
})
export class BookNewComponent {
  private readonly store = inject(Store);
  protected loading = signal(false);

  step = this.store.selectSignal(NewBookState.step);

  protected selectStep(step: NewBookStep) {
    this.store.dispatch(new NewBookSelectStep(step));
  }

  protected readonly NewBookStep = NewBookStep;
}
