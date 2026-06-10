import { Routes } from '@angular/router';
import { BookComponent } from './book/book.component';
import { BookListComponent } from './book-list/book-list.component';
import { confirmLeaveGuard } from './confirm-leave.guard';
import { bookResolveGuard } from './book-resolve.guard';
import { BookApiService } from './book-api.service';

export const bookRoutes: Routes = [
  {
    path: '',
    component: BookComponent,
    providers: [BookApiService],
    children: [
      {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full'
      },
      {
        path: 'list',
        component: BookListComponent
      },
      {
        path: 'detail/:isbn',
        loadComponent: () =>
          import('./book-detail/book-detail.component').then(m => m.BookDetailComponent),
        canDeactivate: [confirmLeaveGuard],
        resolve: {
          book: bookResolveGuard
        }
      }
    ]
  }
];
