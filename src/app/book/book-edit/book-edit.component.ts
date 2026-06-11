import { Component, computed, inject, input, signal } from '@angular/core';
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
import { shareReplay, switchMap } from 'rxjs';
import { tap } from 'rxjs/operators';
import { createAuthorControl, createBookFormGroup } from '../book.form';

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
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './book-edit.component.html',
  styleUrl: './book-edit.component.scss'
})
export class BookEditComponent {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly bookApiService = inject(BookApiService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  protected loading = signal(false);

  book = input.required<Book>();
  form = computed(() => {
    const formGroup: FormGroup<DynamicBookForm> = createBookFormGroup(
      this.formBuilder,
      this.bookApiService
    );

    const editBook = {
      ...this.book(),
      authors: this.book().author.split(',')
    };

    const authorsControls = editBook.authors.map(() => createAuthorControl(this.formBuilder));
    formGroup.controls.authors.clear();
    formGroup.controls.authors.push(authorsControls);

    formGroup.reset(editBook);

    return formGroup;
  });

  protected submit() {
    if (this.form().invalid) {
      return;
    }

    this.loading.set(true);
    const newBook: Partial<Book> = {
      ...this.form().value,
      author: this.form().controls.authors.value.join(','),
    };
    this.bookApiService.updateBook(newBook, this.book().isbn).subscribe({
      next: () =>
        this.router.navigate(['..', 'detail', this.form().controls.isbn.value], {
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

  protected removeAuthor($index: number) {
    this.form().controls.authors.removeAt($index);
  }

  protected addAuthor() {
    this.form().controls.authors.push(createAuthorControl(this.formBuilder));
  }
}
