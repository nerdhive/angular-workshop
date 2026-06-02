import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BookComponent } from './book/book/book.component';
import { RouterOutlet } from '@angular/router';
import { NavigationComponent } from './navigation/navigation.component';
import { Actions } from '@ngxs/store';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  imports: [RouterOutlet, NavigationComponent],
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  private readonly actions$ = inject(Actions);

  constructor() {
    console.log('created', this.constructor.name);
  }
  ngOnInit() {
    this.actions$.subscribe(
      action => console.log('action', action)
    )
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
