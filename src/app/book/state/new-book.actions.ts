import { NewBookStep } from './new-book.model';

export class NewBookSelectStep {
  static readonly type = '[NewBook] Select Step';
  constructor(public step: NewBookStep) {}
}

export class NewBookSubmitStep {
  static readonly type = '[NewBook] Submit Step';
  constructor(public step: NewBookStep) {}
}
