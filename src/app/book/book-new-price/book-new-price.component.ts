import { Component, computed, inject, signal } from '@angular/core';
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
import { NewBookSelectStep, NewBookSubmitStep } from '../state/new-book.actions';
import { NewBookStep } from '../state/new-book.model';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { NgxsFormDirective } from '@ngxs/form-plugin';

@Component({
  selector: 'app-book-new-price',
  imports: [ReactiveFormsModule, JsonPipe, NgxsFormDirective],
  templateUrl: './book-new-price.component.html',
  styleUrl: './book-new-price.component.scss'
})
export class BookNewPriceComponent {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly bookApiService = inject(BookApiService);
  private readonly store = inject(Store);

  form = computed(() => {
    const info = this.store.selectSignal(NewBookState.info)();
    const minPrice = info.model.numPages >= 100 ? 10 : 0;

    return this.formBuilder.group({
      price: [0, [Validators.required, Validators.min(minPrice)]]
    });
  })

  protected submit() {
    this.store.dispatch(new NewBookSubmitStep(NewBookStep.price));
  }
}
