import { ValidationErrors } from '@angular/forms';

export enum NewBookStep {
  info = 'info',
  price = 'price'
}

export interface NewBookInfoModel {
  model: {
    title: string;
    author: string;
    abstract: string;
    isbn: string;
    cover: string;
  };
  dirty: boolean;
  status: string;
  errors: {
    [key: string]: ValidationErrors | null;
  };
}

export interface NewBookStateModel {
  step: NewBookStep;
  info: NewBookInfoModel;
}
