import { Component, input, output, SimpleChanges } from '@angular/core';
import { Book } from '../book';

@Component({
  selector: 'app-book-card',
  imports: [],
  templateUrl: './book-card.component.html',
  styleUrl: './book-card.component.scss'
})
export class BookCardComponent {
  customStyle = {
    color: 'red',
    fontSize: '20px'
  };

  content = input.required<Book>();
  detailClick = output<Book>();

  protected handleDetailClick(event: PointerEvent) {
    console.log(event);
    event.preventDefault();
    this.detailClick.emit(this.content());
  }
  constructor() {
    console.log('created', this.constructor.name);
  }
  ngOnInit() {
    console.log('ngOnInit', this.constructor.name);
  }
  ngOnDestroy() {
    console.log('ngOnDestroy', this.constructor.name);
  }
  ngOnChanges(changes: SimpleChanges) {
    console.log('ngOnChanges', this.constructor.name, changes);
  }
  ngAfterViewInit() {
    console.log('ngAfterViewInit', this.constructor.name);
  }
  ngAfterViewChecked() {
    console.log('ngAfterViewChecked', this.constructor.name);
  }
}
