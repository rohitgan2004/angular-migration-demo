import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <app-header></app-header>
    <main class="container">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    main {
      padding-top: 80px;
      min-height: calc(100vh - 80px);
    }
  `]
})
export class AppComponent {
  title = 'Walmart Storefront Demo';
}
