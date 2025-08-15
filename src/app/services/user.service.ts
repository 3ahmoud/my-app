import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UserService {
  private users = [
    { id: 1, username: 'mahmoud', password: '123' },
    { id: 2, username: 'admin', password: 'admin' }
  ];

  login(username: string, password: string) {
    return this.users.find(u => u.username === username && u.password === password);
  }
}