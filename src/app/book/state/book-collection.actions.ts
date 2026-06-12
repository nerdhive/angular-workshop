import { Book } from '../book';

export class BookLoadAll {
  static readonly type = '[Book] Load All';
}

export class NewBookCreate {
  static readonly type = '[NewBook] Create';
  constructor(readonly book: Book) {}
}
