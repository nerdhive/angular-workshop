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
import { Store } from '@ngxs/store';
import { NewBookState } from '../state/new-book.state';
import { NewBookStep } from '../state/new-book.model';
import { NewBookSelectStep } from '../state/new-book.actions';
import { BookNewInfoComponent } from '../book-new-info/book-new-info.component';

@Component({
  selector: 'app-book-new',
  imports: [ReactiveFormsModule, BookModificationComponent, BookNewInfoComponent],
  templateUrl: './book-new.component.html',
  styleUrl: './book-new.component.scss'
})
export class BookNewComponent {
  private store = inject(Store);
  protected step = this.store.selectSignal(NewBookState.step);

  protected switchStep(step: NewBookStep) {
    this.store.dispatch(new NewBookSelectStep(step));
  }

  protected onSubmit() {
    // TODO move this into the state service
    // const rawValue = this.form.getRawValue();
    // const newBook: Book = {
    //   title: rawValue.title,
    //   abstract: rawValue.abstract,
    //   isbn: rawValue.isbn,
    //   author: rawValue.authors.join(', '),
    //   cover: ''
    // };
    // this.bookService.createBook(newBook).subscribe({
    //   next: createdBook => {
    //     console.log('Book created:', createdBook);
    //
    //     this.router.navigate(['..', 'detail', this.form.controls.isbn.value], {
    //       relativeTo: this.route
    //     });
    //   },
    //   error: err => console.error('Error creating book:', err)
    // });
  }

  protected readonly NewBookStep = NewBookStep;
}
