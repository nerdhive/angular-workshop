import { AsyncValidatorFn, ValidatorFn } from '@angular/forms';
import { BookApiService } from '../book-api.service';
import { catchError, of, throwError } from 'rxjs';
import { map } from 'rxjs/operators';
import { HttpErrorResponse } from '@angular/common/http';

export const uniqueIsbn: (bookApiService: BookApiService) => AsyncValidatorFn = (
  bookApiService: BookApiService
) => {
  return control => {
    const value = control.value || null;

    if (!value) {
      return of(null);
    }

    return bookApiService.getBookByIsbn(value).pipe(
      map(book => ({
        uniqueIsbn: {
          title: book.title
        }
      })),
      catchError((err) => {
        if (err instanceof HttpErrorResponse && err.status === 404) {
          return of(null);
        }

        return throwError(() => err);
      })
    );

    // return bookApiService.getBookOrNullByIsbn(value).pipe(
    //   map(book => {
    //     if (!book) {
    //       return of(null)
    //     }
    //     return {
    //       uniqueIsbn: {
    //         title: book.title
    //       }
    //     };
    //   }),
    // );
  };
};
