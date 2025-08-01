import { Component } from '@angular/core';

@Component({
  selector: 'app-tests',
  standalone: false,
  templateUrl: './tests.html',
  styleUrl: './tests.scss'
})
export class Tests {

 nombre: string = '';
  correo: string = '';
  mostrarDialogo: boolean = false;

  Enviar() {
    this.mostrarDialogo = true;
  }


}
