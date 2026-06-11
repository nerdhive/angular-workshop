import { Component, inject, signal } from '@angular/core';
import {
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

type IForm<T> = {
  [K in keyof T]: FormControl<T[K]>;
};

type DynamicBookForm = IForm<Omit<Book, 'cover'> & { subtitle: string }>;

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
  templateUrl: './book-new.component.html',
  styleUrl: './book-new.component.scss'
})
export class BookNewComponent {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly bookApiService = inject(BookApiService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  protected loading = signal(false);

  form: FormGroup<DynamicBookForm> = this.formBuilder.group({
    isbn: ['', [Validators.required, Validators.minLength(3)], [uniqueIsbn(this.bookApiService)]],
    author: ['', [Validators.required, validAuthorName]],
    title: ['', [Validators.required]],
    subtitle: [''],
    abstract: ['']
  });

  protected submit() {
    if (this.form.invalid) {
      return;
    }

    this.loading.set(true);
    const newBook: Book = {
      ...this.form.getRawValue(),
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
}
