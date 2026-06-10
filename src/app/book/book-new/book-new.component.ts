import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-book-new',
  imports: [ReactiveFormsModule],
  templateUrl: './book-new.component.html',
  styleUrl: './book-new.component.scss'
})
export class BookNewComponent {
  private readonly formBuilder = inject(FormBuilder);

  form = this.formBuilder.group({
    isbn: [''],
    author: [''],
    title: [''],
    subtitle: [''],
    abstract: ['']
  });

  protected submit() {
    console.log(this.form);
  }
}
