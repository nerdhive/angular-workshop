import { CanDeactivateFn } from '@angular/router';
import { BookDetailComponent } from './book-detail/book-detail.component';

export const confirmLeaveGuard: CanDeactivateFn<unknown> = (component, currentRoute, currentState, nextState) => {
  if (component instanceof BookDetailComponent){
    const bookName = component.bookSignal()?.title || 'Unknown';
    return window.confirm(`Leaving book detail page for: ${bookName}`);
  }
  return window.confirm('Are you sure you want to leave?');
};
