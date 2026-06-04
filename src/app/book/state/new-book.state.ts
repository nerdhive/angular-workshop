import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { NewBookStateModel, NewBookStep } from './new-book.model';
import { Injectable } from '@angular/core';
import { NewBookSelectStep, NewBookSubmitStep } from './new-book.actions';

export const NEW_BOOK_STATE_TOKEN = new StateToken<NewBookStateModel>('newBook');

const defaults: NewBookStateModel = {
  step: NewBookStep.info,
  info: {
    model: {
      isbn: '',
      title: '',
      author: '',
      abstract: '',
      cover: '',
    },
    dirty: false,
    status: '',
    errors: {},
  }
}

@State<NewBookStateModel>({
  name: NEW_BOOK_STATE_TOKEN,
  defaults
})
@Injectable()
export class NewBookState {
  @Selector()
  static step(state: NewBookStateModel) {
    return state.step;
  }

  @Action(NewBookSelectStep)
  selectStep(ctx: StateContext<NewBookStateModel>, action: NewBookSelectStep) {
    ctx.patchState({
      step: action.step
    });
  }

  @Action(NewBookSubmitStep)
  submitStep(ctx: StateContext<NewBookStateModel>, action: NewBookSubmitStep) {
    if (action.step === NewBookStep.info) {
      ctx.patchState({
        step: NewBookStep.price
      });
    }
  }
}
