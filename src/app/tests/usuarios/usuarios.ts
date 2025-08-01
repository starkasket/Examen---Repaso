import { Component, OnInit } from '@angular/core';
import { User, UsersService } from '../../services/users';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-usuarios',
  standalone: false,
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.scss'
})
export class Usuarios implements OnInit{
users: User[] = [];
  modalVisible: boolean = false;
  selectedUserIndex: number | null = null;
  selectedUserId: number | null = null;

  userForm: FormGroup;

  constructor(private messageService: MessageService, private userService: UsersService, private fb: FormBuilder) {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    })
  }

  ngOnInit(): void {
    this.userService.getUsers().subscribe(users => {
       this.users = users;
    });
  }
  openModal(user: any, index: number) {
    this.modalVisible = true;
    this.selectedUserIndex = index;
    this.selectedUserId = user.id;
    this.userForm.setValue({ name: user.name, email: user.email })
  }

  nuevo() {
    this.selectedUserIndex = null;
    this.selectedUserId = null;
    this.modalVisible = true;
    this.userForm.reset();
  }

  save() {
    if (this.userForm.invalid) {
      this.messageService.add({ severity: 'error', summary: 'Campos obligatorios', detail: 'Nombre y correo son requeridos' });
      return;
    }
    const { name, email } = this.userForm.value;

    if (this.selectedUserId !== null) {
      this.userService.updateUser(this.selectedUserId, name, email).subscribe(() => {
        this.messageService.add({severity: 'success', summary: 'Actualizado', detail: 'Usuario actualizado correctamente'});
        this.reloadUsers();
      });
    } else {
      this.userService.addUser(name, email).subscribe(() => {
        this.messageService.add({ severity: 'success', summary: 'Guardado', detail: 'Usuario creado correctamente' });
        this.reloadUsers();
      });
    }

    this.modalVisible = false;
    this.userForm.reset();
    this.selectedUserIndex = null;
    this.selectedUserId = null;
  }

  reloadUsers() {
    this.userService.getUsers().subscribe(users => {
      this.users = users;
    });
  }

  eliminar(id: number): void {
    this.userService.deleteUser(id).subscribe(() => {
      this.messageService.add({ severity: 'success', summary: 'Eliminado', detail: 'Usuario eliminado correctamente' });
      this.reloadUsers();
      this.modalVisible = false;
      this.userForm.reset();
      this.selectedUserIndex = null;
      this.selectedUserId = null;
    });
  }

}
