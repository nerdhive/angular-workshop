import { Component, computed, inject, input, Signal, SimpleChanges } from '@angular/core';
import { Book } from '../book';
import { BookApiService } from '../book-api.service';
import { ActivatedRoute, Router } from '@angular/router';
import {
  FormArray,
  FormControl,
  FormGroup,
  FormsModule,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { uniqueIsbnFactory } from '../validators/unique-isbn.validator';
import { validAuthorName } from '../validators/author.validator';
import { JsonPipe } from '@angular/common';
import {
  BookModificationComponent,
  createAuthorsFormControl,
  createBookFormGroup
} from '../book-modification/book-modification.component';

type IForm<T> = {
  [K in keyof T]: FormControl<T[K]>;
};

type BookFormWithAuthors = IForm<Omit<Book, 'author'>> & {
  authors: FormArray<FormControl<string>>;
};

@Component({
  selector: 'app-book-edit',
  imports: [FormsModule, ReactiveFormsModule, BookModificationComponent],
  templateUrl: './book-edit.component.html',
  styleUrl: './book-edit.component.scss'
})
export class BookEditComponent {
  public bookSignal = input.required<Book>({ alias: 'book' });
  protected bookFormSignal = computed(() => {
    const book = this.bookSignal();
    const authors = book.author.split(',');
    const formGroup = createBookFormGroup(this.formBuilder, false, this.bookService);

    formGroup.patchValue(book);
    formGroup.controls.authors.push(
      authors.map(author => createAuthorsFormControl(this.formBuilder, author))
    );

    return formGroup;
  });

  private bookService = inject(BookApiService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private formBuilder = inject(NonNullableFormBuilder);

  protected onSubmit() {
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
}
