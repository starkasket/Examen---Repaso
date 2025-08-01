import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Login } from './login/login';
import { authGuard } from './guards/auth-guard';
import { Index } from './index';

const routes: Routes = [{
    path: '', component: Index
  },{path: 'login', component: Login},
     {
    path: 'test',
    loadChildren: () => import('./tests/tests-module').then(m => m.TestsModule),
      canActivate: [authGuard]
  }, 
     { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
