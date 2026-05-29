import { Routes } from '@angular/router';
import { AboutComponent } from '../about/about.component';
import { BookComponent } from './book/book.component';
import { BookDetailComponent } from './book-detail/book-detail.component';

export const bookRoutes: Routes = [
  {
    path: '',
    component: BookComponent
  },
  {
    path: 'detail/:isbn',
    loadComponent: () => import('./book-detail/book-detail.component').then(m => m.BookDetailComponent)
  }
];
