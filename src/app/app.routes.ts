import { Routes } from '@angular/router';
import {Auth} from './components/auth/auth';
import {CustomersList} from './components/customers-list/customers-list';
import {AuthGuard} from './auth.guard';
import {ErrorPage} from './components/error-page/error-page';

export const routes: Routes = [
  {path: "", component: Auth},
  {path: "customers", component: CustomersList, canActivate: [AuthGuard]},
  {path: "errors/:code", component: ErrorPage},
  {path: "**", redirectTo: 'errors/404'},
];
