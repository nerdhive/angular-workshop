import { Component, computed, input, output } from '@angular/core';
import { Book } from '../book';

@Component({
  selector: 'app-book-card',
  templateUrl: './book-card.component.html',
  styleUrl: './book-card.component.scss'
})
export class BookCardComponent {
  protected customStyle = {
    color: 'red',
    fontSize: '30px'
  };

  content = input.required<Book>();
  hasDetailsLink = input(true);
  isBoxedSize = input(true);
  upperCasedTitle = computed(() => this.content().title.toUpperCase());
  detailClicked = output<Book>();

  protected handleDetailClick(event: PointerEvent) {
    console.log('Detail clicked', event);

    event.preventDefault();

    this.detailClicked.emit(this.content());
  }

  constructor() {
    console.log('created', this.constructor.name);
  }

  ngOnInit() {
    console.log('ngOnInit', this.constructor.name);
  }
  ngOnChanges(changes: any) {
    console.log('ngOnChanges', this.constructor.name, changes);
  }
  ngDoCheck() {
    console.log('ngDoCheck', this.constructor.name);
  }
  ngAfterViewChecked() {
    console.log('ngAfterViewChecked', this.constructor.name);
  }
  ngAfterViewInit() {
    console.log('ngAfterViewInit', this.constructor.name);
  }
  ngOnDestroy() {
    console.log('ngOnDestroy', this.constructor.name);
  }
}
