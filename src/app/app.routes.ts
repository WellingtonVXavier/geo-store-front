import { Routes } from '@angular/router';

import { Dashboard } from './pages/dashboard/dashboard';
import { LojaForm } from './pages/loja-form/loja-form';
import { LojaList } from './pages/loja-list/loja-list';

import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    component: Dashboard
  },
  {
    path: 'nova-loja',
    component: LojaForm
  },
  {
    path: 'lojas',
    component: LojaList
  }
];