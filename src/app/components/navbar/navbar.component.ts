import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  template: `
    <nav>
      <a routerLink="/">Home</a> |
      <a routerLink="/posts">Posts</a> |
      <a routerLink="/login">Login</a>
    </nav>
  `
})
export class NavbarComponent {}