import { Component, output } from '@angular/core';

@Component({
  selector: 'app-input',
  imports: [],
  templateUrl: './input.component.html',
  styleUrl: './input.component.scss',
})
export class InputComponent {
  valueChanged = output<string>();

  protected updateValue(input: Event) {
    this.valueChanged.emit((input.target as HTMLInputElement).value);
  }
}
