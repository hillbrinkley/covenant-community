import { ChangeDetectionStrategy, Component } from '@angular/core';

import { Home } from './pages/home/home.component';

@Component({
  selector: 'app-root',
  imports: [Home],
  template: '<app-home />',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {}
