import { Component, inject } from '@angular/core';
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
import { validAuthorName } from '../validators/author.validator';
import { uniqueIsbnFactory } from '../validators/unique-isbn.validator';

interface BookForm {
  title: FormControl<string>;
  author: FormControl<string>;
  isbn: FormControl<string>;
}

type IForm<T> = {
  [K in keyof T]: FormControl<T[K]>;
};

@Component({
  selector: 'app-book-new',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './book-new.component.html',
  styleUrl: './book-new.component.scss'
})
export class BookNewComponent {
  private bookService = inject(BookApiService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private formBuilder = inject(NonNullableFormBuilder);
  protected form: FormGroup<IForm<Book>> = this.formBuilder.group({
    title: ['', [Validators.required]],
    author: ['', [Validators.required, validAuthorName]],
    isbn: [
      '',
      [Validators.required, Validators.minLength(3)],
      [uniqueIsbnFactory(this.bookService)]
    ],
    cover: ['', []],
    abstract: [
      {
        value: '',
        disabled: true
      },
      []
    ]
  });

  protected onSubmit($event: any) {
    if (this.form.invalid) return;

    console.log($event);
    this.bookService.createBook(this.form.getRawValue()).subscribe({
      next: createdBook => {
        console.log('Book created:', createdBook);

        this.router.navigate(['..', 'detail', this.form.controls.isbn.value], {
          relativeTo: this.route
        });
      },
      error: err => console.error('Error creating book:', err)
    });
  }
}
