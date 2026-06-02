import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { NewBookStateModel, NewBookStep } from './new-book.model';
import { Injectable } from '@angular/core';
import { NewBookSelectStep } from './new-book.actions';

export const NEW_BOOK_STATE_TOKEN = new StateToken<NewBookStateModel>('newBook');

const defaults: NewBookStateModel = {
  step: NewBookStep.info
}

@State<NewBookStateModel>({
  name: NEW_BOOK_STATE_TOKEN,
  defaults,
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
}
