import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';

export const routes: Routes = [
  {path: '', redirectTo: 'home', pathMatch: 'full'},
  {path: 'home', component: HomeComponent},

  {path: 'cadastro/adicionar-usuario',
    loadComponent: () =>
      import('./components/clients/cadastro/cadastro.component')
        .then(m => m.CadastroComponent)
  },
  {path: 'admin/clients-list',
    loadComponent: () =>
      import('./components/clients/client-list/client-list.component')
        .then(m => m.ClientListComponent)
  }
];
