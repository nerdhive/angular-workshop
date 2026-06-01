import { AbstractControl, ValidatorFn } from '@angular/forms';

export const validAuthorName: ValidatorFn = (control: AbstractControl) => {
  const value = control.value;
  if (!value) {
    return null;
  }

  const hasNumeric = /[0-9]+/.test(value);
  return hasNumeric ? { invalidAuthor: true } : null;
};
