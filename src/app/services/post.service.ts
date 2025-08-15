import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class PostService {
  private posts = [
    { id: 1, title: 'First Post', content: 'Hello World!' },
    { id: 2, title: 'Angular Rocks', content: 'Standalone Components are great!' }
  ];

  getPosts() {
    return this.posts;
  }
}