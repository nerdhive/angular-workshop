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

type IForm<T> = {
  [K in keyof T]: T[K] extends Array<infer U> ? FormArray<FormControl<U>> : FormControl<T[K]>;
};

type DynamicBookForm = IForm<
  Omit<Book, 'cover' | 'author'> & { subtitle: string; authors: string[] }
>;

interface BookForm {
  isbn: FormControl<string>;
  author: FormControl<string>;
  title: FormControl<string>;
  subtitle: FormControl<string>;
  abstract: FormControl<string>;
}

@Component({
  selector: 'app-book-new',
  imports: [ReactiveFormsModule, JsonPipe, MatButtonToggleGroup, MatButtonToggle],
  templateUrl: './book-new.component.html',
  styleUrl: './book-new.component.scss'
})
export class BookNewComponent {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly bookApiService = inject(BookApiService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(Store);
  protected loading = signal(false);

  step = this.store.selectSignal(NewBookState.step);

  form: FormGroup<DynamicBookForm> = this.formBuilder.group({
    isbn: ['', [Validators.required, Validators.minLength(3)], [uniqueIsbn(this.bookApiService)]],
    authors: this.formBuilder.array([this.createAuthorControl()], [Validators.required]),
    title: ['', [Validators.required]],
    subtitle: [''],
    abstract: ['']
  });

  protected selectStep(step: NewBookStep) {
    this.store.dispatch(new NewBookSelectStep(step));
  }

  protected submit() {
    if (this.form.invalid) {
      return;
    }

    this.loading.set(true);
    const newBook: Book = {
      ...this.form.getRawValue(),
      author: this.form.controls.authors.value.join(','),
      cover: ''
    };
    this.bookApiService.createBook(newBook).subscribe({
      next: () =>
        this.router.navigate(['..', 'detail', this.form.controls.isbn.value], {
          relativeTo: this.route
        }),
      error: err => {
        if (err instanceof HttpErrorResponse) {
          console.error('Fehler beim Speichern', err.error);
        } else {
          console.error('Unbekannter Fehler', err);
        }
        this.loading.set(false);
      }
    });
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
