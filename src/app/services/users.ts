import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';

export interface User{
  id: number,
  name: string, email: string
}

const key = 'userList'


@Injectable({
  providedIn: 'root'
})
export class UsersService {
   private userSubject = new BehaviorSubject<User[]>([]);
  private currentId = 1;


  constructor() {
    const storedUsers = localStorage.getItem(key);

    if (storedUsers) {
      const parsedUsers: User[] = JSON.parse(storedUsers);
      this.userSubject.next(parsedUsers);
      const maxId = parsedUsers.reduce((max, user) => user.id > max ? user.id : max, 0)
      this.currentId = maxId + 1;
    }

    this.userSubject.subscribe(users => {
      localStorage.setItem(key, JSON.stringify(users));
    });

  }


  getUsers(): Observable<User[]> {
    return this.userSubject.asObservable();
  }


  addUser(name: string, email: string): Observable<void> {
    const newUser: User = {
      id: this.currentId++, name, email
    };
    const updatedUsers = [...this.userSubject.getValue(), newUser];
    this.userSubject.next(updatedUsers);
    return of(void 0);
  }


  updateUser(id: number, name: string, email: string): Observable<void> {
    const users = this.userSubject.getValue();
    const updatedUsers = users.map(user => user.id === id ? { ...user, name, email } : user);
    this.userSubject.next(updatedUsers);
    return of(void 0);
  }



  deleteUser(id: number): Observable<void> {
    const users = this.userSubject.getValue();
    const updatedUsers = users.filter(user => user.id !== id);
    this.userSubject.next(updatedUsers);
    return of(void 0);
  }
}
