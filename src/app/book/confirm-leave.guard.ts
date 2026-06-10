import { CanDeactivateFn } from '@angular/router';
import { BookDetailComponent } from './book-detail/book-detail.component';

export const confirmLeaveGuard: CanDeactivateFn<unknown> = (component, currentRoute, currentState, nextState) => {
  if (component instanceof BookDetailComponent) {
    const book = component.bookSignal();
    return window.confirm(`Are you sure you want to leave? You have unsaved changes for book ${book?.title}`);
  }
  console.log(component, currentRoute, currentState, nextState)
  return window.confirm('Are you sure you want to leave?');
};
