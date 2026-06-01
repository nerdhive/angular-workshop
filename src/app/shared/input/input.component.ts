import { Component, inject, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  imports: [ReactiveFormsModule],
  templateUrl: './input.component.html',
  styleUrl: './input.component.scss'
})
export class InputComponent {
  valueChanged = output<string>();
  protected control = inject(NonNullableFormBuilder).control('');

  ngOnInit() {
    this.control.valueChanges.subscribe(value => {
      this.valueChanged.emit(value);
    })
  }
}
