import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-book-new',
  imports: [ReactiveFormsModule],
  templateUrl: './book-new.component.html',
  styleUrl: './book-new.component.scss',
})
export class BookNewComponent {
  private formBuilder = inject(FormBuilder);
  protected form = this.formBuilder.group({
    title: '',
    author: '',
    isbn: '',
  })

  protected onSubmit($event: any) {
    console.log($event);
  }
}
