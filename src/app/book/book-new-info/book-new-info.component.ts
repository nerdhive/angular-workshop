import { Component, inject } from '@angular/core';
import {
  BookModificationComponent,
  createBookFormGroup
} from '../book-modification/book-modification.component';
import { NewBookSelectStep, NewBookSubmitStep } from '../state/new-book.actions';
import { Store } from '@ngxs/store';
import {
  FormArray,
  FormControl,
  FormGroup,
  NonNullableFormBuilder,
  ReactiveFormsModule
} from '@angular/forms';
import { Book } from '../book';
import { BookApiService } from '../book-api.service';
import { NewBookStep } from '../state/new-book.model';

type IForm<T> = {
  [K in keyof T]: FormControl<T[K]>;
};

type BookFormWithAuthors = IForm<Omit<Book, 'author'>> & {
  authors: FormArray<FormControl<string>>;
};

@Component({
  selector: 'app-book-new-info',
  imports: [BookModificationComponent],
  templateUrl: './book-new-info.component.html',
  styleUrl: './book-new-info.component.scss'
})
export class BookNewInfoComponent {
  private store = inject(Store);
  private formBuilder = inject(NonNullableFormBuilder);
  private bookService = inject(BookApiService);
  protected form: FormGroup<BookFormWithAuthors> = createBookFormGroup(
    this.formBuilder,
    true,
    this.bookService
  );

  protected onSubmit() {
    this.store.dispatch(new NewBookSubmitStep(NewBookStep.info));
  }
}
