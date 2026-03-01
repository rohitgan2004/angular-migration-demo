import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  template: `
    <header class="header">
      <div class="container header-content">
        <a routerLink="/" class="logo">
          <span class="logo-text">Walmart</span>
        </a>
        
        <nav class="nav">
          <a routerLink="/products" routerLinkActive="active">Products</a>
          <a routerLink="/cart" routerLinkActive="active">
            Cart
            <!-- MIGRATION NOTE: *ngIf will become @if in Angular 18 -->
            <span *ngIf="cartCount$ | async as count" class="cart-badge">
              {{ count }}
            </span>
          </a>
        </nav>
        
        <!-- MIGRATION NOTE: *ngIf with else will become @if/@else -->
        <div *ngIf="isLoggedIn; else loginButton" class="user-menu">
          <span>Welcome, {{ userName }}</span>
          <button class="btn btn-primary" (click)="logout()">Logout</button>
        </div>
        <ng-template #loginButton>
          <button class="btn btn-primary" (click)="login()">Sign In</button>
        </ng-template>
      </div>
    </header>
  `,
  styles: [`
    .header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: 64px;
      background: var(--walmart-blue);
      color: white;
      z-index: 100;
    }
    .header-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 100%;
    }
    .logo-text {
      font-size: 24px;
      font-weight: bold;
      color: var(--walmart-yellow);
    }
    .nav {
      display: flex;
      gap: 24px;
    }
    .nav a {
      color: white;
      text-decoration: none;
      position: relative;
    }
    .nav a.active {
      font-weight: bold;
    }
    .cart-badge {
      position: absolute;
      top: -8px;
      right: -12px;
      background: var(--walmart-yellow);
      color: var(--walmart-dark);
      border-radius: 50%;
      width: 20px;
      height: 20px;
      font-size: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .user-menu {
      display: flex;
      align-items: center;
      gap: 16px;
    }
  `]
})
export class HeaderComponent implements OnInit {
  isLoggedIn = false;
  userName = '';
  cartCount$!: Observable<number>;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartCount$ = this.cartService.getCart().pipe(
      map(items => items.reduce((sum, item) => sum + item.quantity, 0))
    );
  }

  login(): void {
    this.isLoggedIn = true;
    this.userName = 'John Doe';
  }

  logout(): void {
    this.isLoggedIn = false;
    this.userName = '';
  }
}
