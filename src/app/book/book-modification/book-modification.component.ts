import { Component, computed, inject, input, output } from '@angular/core';
import { Book } from '../book';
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
import { BookApiService } from '../book-api.service';
import { validAuthorName } from '../validators/author.validator';
import { JsonPipe } from '@angular/common';
import { NgxsFormDirective } from '@ngxs/form-plugin';

type IForm<T> = {
  [K in keyof T]: FormControl<T[K]>;
};

type BookFormWithAuthors = IForm<Omit<Book, 'author'>> & {
  authors: FormArray<FormControl<string>>;
};

export function createTitleFormControl(formBuilder: NonNullableFormBuilder) {
  return formBuilder.control('', [Validators.required]);
}

export function createAuthorsFormControl(formBuilder: NonNullableFormBuilder, author: string) {
  return formBuilder.control(author, [Validators.required, validAuthorName]);
}

export function createBookFormGroup(formBuilder: NonNullableFormBuilder, create: boolean, bookService: BookApiService): FormGroup<BookFormWithAuthors> {
  return formBuilder.group({
    title: createTitleFormControl(formBuilder),
    authors: formBuilder.array<FormControl<string>>(create ? [createAuthorsFormControl(formBuilder, '')] : []),
    isbn: [
      {
        value: '',
        disabled: !create
      },
      [Validators.required, Validators.minLength(3)],
      [uniqueIsbnFactory(bookService)]
    ],
    cover: [''],
    abstract: [''],
  });
}

@Component({
  selector: 'app-book-modification',
  imports: [FormsModule, JsonPipe, ReactiveFormsModule, NgxsFormDirective],
  templateUrl: './book-modification.component.html',
  styleUrl: './book-modification.component.scss'
})
export class BookModificationComponent {
  public save = output<void>();
  public bookFormSignal = input.required<FormGroup<BookFormWithAuthors>>();

  private formBuilder = inject(NonNullableFormBuilder);

  protected onSubmit(): void {
    if (this.bookFormSignal().invalid) return;

    this.save.emit();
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
