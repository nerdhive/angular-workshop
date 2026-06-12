import { NewBookStateModel, NewBookStep } from './new-book.model';
import { Injectable } from '@angular/core';
import { Action, Selector, State, StateContext, StateToken } from '@ngxs/store';
import { NewBookSelectStep, NewBookSubmitStep } from './new-book.actions';
import { NewBookCreate } from './book-collection.actions';

export const NEW_BOOK_STATE = new StateToken<NewBookStateModel>('newBook');

const defaults: NewBookStateModel = {
  step: NewBookStep.info,
  info: {
    model: {
      isbn: '',
      title: '',
      subtitle: '',
      author: '',
      abstract: '',
      cover: '',
      numPages: 1000
    },
    dirty: false,
    status: '',
    errors: {}
  },
  price: {
    model: {
      price: 0
    },
    dirty: false,
    status: '',
    errors: {}
  }
};

@State<NewBookStateModel>({
  name: NEW_BOOK_STATE,
  defaults
})
@Injectable()
export class NewBookState {
  @Selector()
  static step(state: NewBookStateModel) {
    return state.step;
  }

  @Selector()
  static info(state: NewBookStateModel) {
    return state.info;
  }

  @Action(NewBookSelectStep)
  selectStep(ctx: StateContext<NewBookStateModel>, action: NewBookSelectStep) {
    ctx.patchState({
      step: action.step
    });
  }

  @Action(NewBookSubmitStep)
  submitStep(ctx: StateContext<NewBookStateModel>, action: NewBookSubmitStep) {
    const steps = Object.values(NewBookStep);
    const currentStep = steps[steps.indexOf(action.step)];
    if (ctx.getState()[currentStep].status !== 'VALID') {
      return;
    }
    const nextStep = steps[steps.indexOf(action.step) + 1];
    if (nextStep) {
      ctx.patchState({
        step: nextStep
      });
    } else {
      const data = ctx.getState();
      ctx.dispatch(new NewBookCreate({
        title: data.info.model.title,
        isbn: data.info.model.isbn,
        author: data.info.model.author,
        abstract: data.info.model.abstract,
        cover: data.info.model.cover,
      }));
    }
  }
}
