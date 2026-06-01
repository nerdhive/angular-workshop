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

interface BookForm {
  title: FormControl<string>;
  author: FormControl<string>;
  isbn: FormControl<string>;
}

type IForm<T> = {
  [K in keyof T]: FormControl<T[K]>;
}

@Component({
  selector: 'app-book-new',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './book-new.component.html',
  styleUrl: './book-new.component.scss'
})
export class BookNewComponent {
  private formBuilder = inject(NonNullableFormBuilder);
  protected form: FormGroup<IForm<Book>> = this.formBuilder.group({
    title: ['', [Validators.required]],
    author: ['', [Validators.required]],
    isbn: ['', [Validators.required]],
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
    console.log($event);
  }
}
