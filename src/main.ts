import { provideZoneChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { withNgxsReduxDevtoolsPlugin } from '@ngxs/devtools-plugin';
import { provideStore, withNgxsDevelopmentOptions } from '@ngxs/store';
import { withNgxsFormPlugin } from '@ngxs/form-plugin';

bootstrapApplication(AppComponent, {
  ...appConfig,
  providers: [
    provideZoneChangeDetection(),
    ...appConfig.providers,
    provideStore(
      [],
      withNgxsReduxDevtoolsPlugin(),
      withNgxsDevelopmentOptions({
        warnOnUnhandledActions: true
      }),
      withNgxsFormPlugin(),
    )
  ]
}).catch(err => console.error(err));
