import { ValidatorFn } from '@angular/forms';

export const validAuthorName: ValidatorFn = control => {
  const value = control.value || null;

  if (!value) {
    return null;
  }

  const hasNumeric = /[0-9]+/.test(value);
  return hasNumeric ? { invalidAuthor: true } : null;
};

// export const validAuthorName = () => validAuthorName;
//
// export function validAuthorName(): ValidatorFn {
//   return control => {
//     const value = control.value || null;
//
//     if (!value) {
//       return null;
//     }
//
//     const hasNumeric = /[0-9]+/.test(value);
//     return hasNumeric ? { invalidAuthor: true } : null;
//   };
// }
