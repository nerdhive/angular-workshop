import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BookComponent } from './book/book/book.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  imports: [BookComponent],
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  constructor() {
    console.log('created', this.constructor.name);
  }
  ngOnInit() {
    console.log('ngOnInit', this.constructor.name);
  }
  ngOnDestroy() {
    console.log('ngOnDestroy', this.constructor.name);
  }
  ngOnChanges() {
    console.log('ngOnChanges', this.constructor.name);
  }
  ngAfterViewInit() {
    console.log('ngAfterViewInit', this.constructor.name);
  }
  ngAfterViewChecked() {
    console.log('ngAfterViewChecked', this.constructor.name);
  }
  ngDoCheck() {
    console.log('ngDoCheck', this.constructor.name);
  }
}
