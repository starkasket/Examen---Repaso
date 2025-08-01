import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Usuarios } from './usuarios/usuarios';
import { Tests } from './tests';

const routes: Routes = [{ path: '', component: Usuarios },
  { path: 'usuarios', component: Usuarios }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TestsRoutingModule { }
