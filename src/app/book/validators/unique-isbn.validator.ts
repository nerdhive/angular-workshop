import { AbstractControl, AsyncValidatorFn } from '@angular/forms';
import { BookApiService } from '../book-api.service';
import { catchError, map, of, throwError } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

export const uniqueIsbnFactory: (service: BookApiService) => AsyncValidatorFn =
  (service: BookApiService) => (control: AbstractControl) => {
    const isbn = control.value;

    if (!isbn) {
      return of(null);
    }
    return service.getBookByIsbn(isbn).pipe(
      map(book => {
        return {
          uniqueIsbn: {
            collidingTitle: book.title
          }
        }
      }),
      catchError((err) => {
          if (err instanceof HttpErrorResponse && err.status === 404) {
            return of(null);
          }
          return throwError(() => err);
      })
    );
  };

// export function uniqueIsbn(service: BookApiService): AsyncValidatorFn {
//   return (control: AbstractControl) => {
//     const isbn = control.value;
//     ...
//   };
// }
