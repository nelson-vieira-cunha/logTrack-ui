import { Routes } from '@angular/router';
import { ViagensComponent } from './pages/viagens/viagens.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'viagens',
    pathMatch: 'full'
  },
  {
    path: 'viagens',
    component: ViagensComponent
  },
  {
    path: '**',
    redirectTo: 'viagens'
  }
];