// Angular
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/invoices',
    pathMatch: 'full'
  },
  {
    path: 'invoices',
    loadComponent: () => import('./pages/invoice-list/invoice-list.component').then(m => m.InvoiceListComponent)
  },
  {
    path: 'invoices/new',
    loadComponent: () => import('./pages/invoice-form/invoice-form.component').then(m => m.InvoiceFormComponent)
  },
  {
    path: 'invoices/:id',
    loadComponent: () => import('./pages/invoice-details/invoice-details').then(m => m.InvoiceDetailsComponent)
  },
  {
    path: 'invoices/:id/edit',
    loadComponent: () => import('./pages/invoice-form/invoice-form.component').then(m => m.InvoiceFormComponent)
  }
];

