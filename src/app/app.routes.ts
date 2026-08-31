import { Routes } from '@angular/router';

export const SYSTEM_BANK_ROUTES: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./features/system-bank/system-bank.routes').then((m) => m.SYSTEM_BANK_ROUTES),
  },
  {
    path: '**',
    redirectTo: '',
  },
];

export const routes: Routes = SYSTEM_BANK_ROUTES;
