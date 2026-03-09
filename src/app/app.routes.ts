import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: 'signals/linked-signal',
    loadComponent: () =>
      import('./features/signals/linked-signal/linked-signal.component')
        .then(m => m.LinkedSignal)
  },
  {
    path: 'signals/resources',
    loadComponent: () =>
      import('./features/signals/resources/resources')
        .then(m => m.Resources)
  },
  {
    path: 'signals/effects',
    loadComponent: () =>
      import('./features/signals/effects/effects')
        .then(m => m.Effects)
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'signals/linked-signal'
  },
  {
    path: '**',
    redirectTo: 'signals/linked-signal'
  }
];
