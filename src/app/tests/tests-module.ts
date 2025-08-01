import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TestsRoutingModule } from './tests-routing-module';
import { Tests } from './tests';
import { Usuarios } from './usuarios/usuarios';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { CardModule } from 'primeng/card';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { ButtonModule } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { Index } from './index/index';


@NgModule({
  declarations: [
    Tests,
    Usuarios,
    Index
  ],
  imports: [
    CommonModule,
    TestsRoutingModule,
     InputTextModule,
    DialogModule,
    CardModule,
    FormsModule,
    TableModule,
    ToastModule,
    ReactiveFormsModule,
    ButtonModule
  ],
  providers: [
    MessageService
  ]
})
export class TestsModule { }
