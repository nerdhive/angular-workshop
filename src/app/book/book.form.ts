import { NonNullableFormBuilder, Validators } from '@angular/forms';
import { uniqueIsbn } from './validators/unique-isbn.validator';
import { BookApiService } from './book-api.service';
import { validAuthorName } from './validators/validAuthorName';

export function createBookFormGroup(formBuilder: NonNullableFormBuilder, bookApiService: BookApiService) {
  return formBuilder.group({
    isbn: [
      {
        value: '',
        disabled: true
      },
      [Validators.required, Validators.minLength(3)],
      [uniqueIsbn(bookApiService)]
    ],
    authors: formBuilder.array([createAuthorControl(formBuilder)], [Validators.required]),
    title: ['', [Validators.required]],
    subtitle: [''],
    abstract: ['']
  });
}

export function createAuthorControl(formBuilder: NonNullableFormBuilder) {
  return formBuilder.control('', [Validators.required, validAuthorName]);
}
