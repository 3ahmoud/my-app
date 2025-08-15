import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <p>© 2025 Mahmoud Walied - All Rights Reserved</p>
    </footer>
  `,
  styles: [`
    .footer {
      background-color: #222;
      color: #fff;
      text-align: center;
      padding: 1rem 0;
      margin-top: 2rem;
      font-size: 14px;
    }
  `]
})
export class FooterComponent {}