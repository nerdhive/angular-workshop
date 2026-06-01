import { Component, inject } from '@angular/core';
import {
  FormArray,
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
import {
  BookModificationComponent,
  createBookFormGroup
} from '../book-modification/book-modification.component';

type IForm<T> = {
  [K in keyof T]: FormControl<T[K]>;
};

type BookFormWithAuthors = IForm<Omit<Book, 'author'>> & {
  authors: FormArray<FormControl<string>>;
};

@Component({
  selector: 'app-book-new',
  imports: [ReactiveFormsModule, BookModificationComponent],
  templateUrl: './book-new.component.html',
  styleUrl: './book-new.component.scss'
})
export class BookNewComponent {
  private bookService = inject(BookApiService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private formBuilder = inject(NonNullableFormBuilder);
  protected form: FormGroup<BookFormWithAuthors> = createBookFormGroup(this.formBuilder, true, this.bookService);

  protected onSubmit() {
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
