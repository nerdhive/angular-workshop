import { Component, computed, inject, input, Signal, SimpleChanges } from '@angular/core';
import { Book } from '../book';
import { BookApiService } from '../book-api.service';
import { ActivatedRoute, Router } from '@angular/router';
import {
  FormArray,
  FormControl,
  FormGroup, FormsModule,
  NonNullableFormBuilder, ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { uniqueIsbnFactory } from '../validators/unique-isbn.validator';
import { validAuthorName } from '../validators/author.validator';
import { JsonPipe } from '@angular/common';

type IForm<T> = {
  [K in keyof T]: FormControl<T[K]>;
};

type BookFormWithAuthors = IForm<Omit<Book, 'author'>> & {
  authors: FormArray<FormControl<string>>;
};


@Component({
  selector: 'app-book-edit',
  imports: [FormsModule, JsonPipe, ReactiveFormsModule],
  templateUrl: './book-edit.component.html',
  styleUrl: './book-edit.component.scss'
})
export class BookEditComponent {
  public bookSignal = input.required<Book>({ alias: 'book' });
  protected bookFormSignal = computed(() => {
    const book = this.bookSignal();
    const authors = book.author.split(',');
    const formGroup = this.formBuilder.group({
      title: ['', [Validators.required]],
      authors: this.formBuilder.array<string>([]),
      isbn: [
        {
          value: '',
          disabled: true
        },
        [Validators.required, Validators.minLength(3)],
        [uniqueIsbnFactory(this.bookService)]
      ]
    });
    formGroup.patchValue(book);
    formGroup.controls.authors.push(authors.map(author => this.createAuthorControl(author)));

    return formGroup;
  });

  private bookService = inject(BookApiService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private formBuilder = inject(NonNullableFormBuilder);

  protected onSubmit($event: any) {
    if (this.bookFormSignal().invalid) return;

    const rawValue = this.bookFormSignal().getRawValue();
    const updatedBook: Partial<Book> = {
      title: rawValue.title,
      isbn: rawValue.isbn,
      author: rawValue.authors.join(',')
    };
    this.bookService.updateBook(this.bookSignal().isbn, updatedBook).subscribe({
      next: createdBook => {
        console.log('Book created:', createdBook);

        this.router.navigate(['../..', 'detail', this.bookSignal().isbn], {
          relativeTo: this.route
        });
      },
      error: err => console.error('Error creating book:', err)
    });
  }

  private createAuthorControl(author: string = '') {
    return this.formBuilder.control(author, [Validators.required, validAuthorName]);
  }

  protected addAuthor() {
    this.bookFormSignal().controls.authors.push(this.createAuthorControl());
  }

  protected removeAuthor($index: number) {
    this.bookFormSignal().controls.authors.removeAt($index);
  }
}
