import { Routes } from '@angular/router';
import { BookComponent } from './book/book.component';
import { BookListComponent } from './book-list/book-list.component';
import { confirmLeaveGuard } from './confirm-leave.guard';
import { bookResolveGuard } from './book-resolve.guard';
import { BookApiService } from './book-api.service';
import { BookNewComponent } from './book-new/book-new.component';
import { provideStates } from '@ngxs/store';
import { BookCollectionState } from './state/book-collection.state';

export const bookRoutes: Routes = [
  {
    path: '',
    component: BookComponent,
    providers: [BookApiService, provideStates([BookCollectionState])],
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
        path: 'new',
        component: BookNewComponent
      },
      {
        path: 'detail/:isbn',
        loadComponent: () =>
          import('./book-detail/book-detail.component').then(m => m.BookDetailComponent),
        canDeactivate: [confirmLeaveGuard],
        resolve: {
          book: bookResolveGuard
        }
      },
      {
        path: 'edit/:isbn',
        loadComponent: () =>
          import('./book-edit/book-edit.component').then(m => m.BookEditComponent),
        canDeactivate: [confirmLeaveGuard],
        resolve: {
          book: bookResolveGuard
        }
      }
    ]
  }
];
