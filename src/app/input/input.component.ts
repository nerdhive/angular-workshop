import { Component, output } from '@angular/core';

@Component({
  selector: 'app-input',
  imports: [],
  templateUrl: './input.component.html',
  styleUrl: './input.component.scss',
})
export class InputComponent {
  valueChanged = output<string>();

  protected valueChange($event: Event) {
    const value = ($event.target as HTMLInputElement).value;
    this.valueChanged.emit(value);
  }
}
