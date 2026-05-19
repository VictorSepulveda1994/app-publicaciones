import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/publications-page/publications-page.component').then(
        (module) => module.PublicationsPageComponent
      )
  },
  {
    path: 'publication/new',
    loadComponent: () =>
      import('./pages/publication-form-page/publication-form-page.component').then(
        (module) => module.PublicationFormPageComponent
      )
  },
  { path: '**', redirectTo: '' }
];
