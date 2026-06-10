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

type IForm<T> = {
  [K in keyof T]: FormControl<T[K]>;
}

type DynamicBookForm = IForm<Omit<Book, 'cover'> & {subtitle: string}>;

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

  form: FormGroup<DynamicBookForm> = this.formBuilder.group({
    isbn: ['', [Validators.required, Validators.minLength(3)]],
    author: ['', [Validators.required]],
    title: ['', [Validators.required]],
    subtitle: [''],
    abstract: ['']
  });

  protected submit() {
    console.log(this.form);
  }
}
