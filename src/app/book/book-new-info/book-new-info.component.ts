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
import { NewBookSelectStep, NewBookSubmitStep } from '../state/new-book.actions';
import { NewBookStep } from '../state/new-book.model';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { NgxsFormDirective } from '@ngxs/form-plugin';

type IForm<T> = {
  [K in keyof T]: T[K] extends Array<infer U> ? FormArray<FormControl<U>> : FormControl<T[K]>;
};

type DynamicBookForm = IForm<
  Omit<Book, 'cover' | 'author'> & { subtitle: string; authors: string[]; numPages: number }
>;

interface BookForm {
  isbn: FormControl<string>;
  author: FormControl<string>;
  title: FormControl<string>;
  subtitle: FormControl<string>;
  abstract: FormControl<string>;
}

@Component({
  selector: 'app-book-new-info',
  imports: [
    ReactiveFormsModule,
    JsonPipe,
    NgxsFormDirective
  ],
  templateUrl: './book-new-info.component.html',
  styleUrl: './book-new-info.component.scss'
})
export class BookNewInfoComponent {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly bookApiService = inject(BookApiService);
  private readonly store = inject(Store);

  form: FormGroup<DynamicBookForm> = this.formBuilder.group({
    isbn: ['', [Validators.required, Validators.minLength(3)], [uniqueIsbn(this.bookApiService)]],
    authors: this.formBuilder.array([this.createAuthorControl()], [Validators.required]),
    title: ['', [Validators.required]],
    subtitle: [''],
    abstract: [''],
    numPages: [0],
  });

  protected selectStep(step: NewBookStep) {
    this.store.dispatch(new NewBookSelectStep(step));
  }

  protected submit() {
    this.store.dispatch(new NewBookSubmitStep(NewBookStep.info));
  }

  private createAuthorControl() {
    return this.formBuilder.control('', [Validators.required, validAuthorName]);
  }

  protected removeAuthor($index: number) {
    this.form.controls.authors.removeAt($index);
  }

  protected addAuthor() {
    this.form.controls.authors.push(this.createAuthorControl());
  }

  protected readonly NewBookStep = NewBookStep;
}
