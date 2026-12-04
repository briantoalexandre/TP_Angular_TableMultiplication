import { Routes } from '@angular/router';
import { PageTableMult } from './page-table-mult/page-table-mult';

export const routes: Routes = [
  { path: 'table-multiplication', component: PageTableMult },
  { path: '', redirectTo: 'page-home'}
];
