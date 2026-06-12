import { NewBookStateModel, NewBookStep } from './new-book.model';
import { Injectable } from '@angular/core';
import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { NewBookSelectStep } from './new-book.actions';

export const NEW_BOOK_STATE = new StateToken<NewBookStateModel>('newBook');

@State<NewBookStateModel>({
  name: NEW_BOOK_STATE,
  defaults: {
    step: NewBookStep.info
  }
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
