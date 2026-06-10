import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavigationComponent } from './navigation/navigation.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  imports: [RouterOutlet, NavigationComponent],
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  title = 'Generali!';

  ngOnInit() {
    console.log('ngOnInit', this.constructor.name);
  }
  ngOnChanges() {
    console.log('ngOnChanges', this.constructor.name);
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
