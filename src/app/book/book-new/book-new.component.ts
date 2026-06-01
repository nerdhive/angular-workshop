import { Component, inject } from '@angular/core';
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

type BookFormWithAuthors = IForm<Omit<Book, 'author'>> & {
  authors: FormArray<FormControl<string>>;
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
  protected form: FormGroup<BookFormWithAuthors> = this.formBuilder.group({
    // protected form = this.formBuilder.group({
    title: ['', [Validators.required]],
    //author: ['', [Validators.required, validAuthorName]],
    authors: this.formBuilder.array([this.createAuthorControl()], [Validators.required]),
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
    // Object.keys(this.form.getRawValue())
    //   .filter(key => key !== 'authors')
    //   .reduce((acc: Partial<Book>, key: string) => {
    //     const typedKey = key as keyof Book;
    //     acc[typedKey] = this.form.getRawValue()[typedKey];
    //     return acc;
    //   }, {} as Partial<Book>)
    const rawValue = this.form.getRawValue();
    const newBook: Book = {
      title: rawValue.title,
      abstract: rawValue.abstract,
      isbn: rawValue.isbn,
      author: rawValue.authors.join(', '),
      cover: ''
    };
    this.bookService.createBook(newBook).subscribe({
      next: createdBook => {
        console.log('Book created:', createdBook);

        this.router.navigate(['..', 'detail', this.form.controls.isbn.value], {
          relativeTo: this.route
        });
      },
      error: err => console.error('Error creating book:', err)
    });
  }

  private createAuthorControl() {
    return this.formBuilder.control('', [Validators.required, validAuthorName]);
  }

  protected addAuthor() {
    this.form.controls.authors.push(this.createAuthorControl());
  }

  protected removeAuthor($index: number) {
    this.form.controls.authors.removeAt($index);
  }
}
