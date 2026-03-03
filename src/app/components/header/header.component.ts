import { Component, OnInit } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, AsyncPipe, RouterLink, RouterLinkActive],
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
            @if (cartCount$ | async; as count) {
              <span class="cart-badge">
                {{ count }}
              </span>
            }
          </a>
        </nav>
        
        @if (isLoggedIn) {
          <div class="user-menu">
            <span>Welcome, {{ userName }}</span>
            <button class="btn btn-primary" (click)="logout()">Logout</button>
          </div>
        } @else {
          <button class="btn btn-primary" (click)="login()">Sign In</button>
        }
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
