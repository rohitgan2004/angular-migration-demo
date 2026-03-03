import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AsyncPipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService, CartItem } from '../../services/cart.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink, AsyncPipe, DecimalPipe, FormsModule],
  template: `
    <div class="cart-page">
      <h1>Shopping Cart</h1>
      
      @if (cartItems$ | async; as items) {
        
        <!-- Empty cart state -->
        @if (items.length === 0) {
          <div class="empty-cart">
            <div class="empty-cart-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added anything yet.</p>
            <a routerLink="/products" class="btn btn-primary">Start Shopping</a>
          </div>
        }
        
        <!-- Cart with items -->
        @if (items.length > 0) {
          <div class="cart-content">
            <div class="cart-items">
              @for (item of items; track item.product.id; let i = $index, isFirst = $first, isLast = $last) {
                <div class="cart-item card"
                     [class.first-item]="isFirst"
                     [class.last-item]="isLast">
                  <img [src]="item.product.imageUrl" [alt]="item.product.name" class="item-image">
                  
                  <div class="item-details">
                    <h3>{{ item.product.name }}</h3>
                    <p class="item-price">\${{ item.product.price | number:'1.2-2' }}</p>
                    
                    <div class="quantity-controls">
                      <button 
                        class="qty-btn" 
                        (click)="decreaseQuantity(item)"
                        [disabled]="item.quantity <= 1">-</button>
                      <span class="quantity">{{ item.quantity }}</span>
                      <button 
                        class="qty-btn" 
                        (click)="increaseQuantity(item)">+</button>
                    </div>
                  </div>
                  
                  <div class="item-actions">
                    <p class="item-total">\${{ item.product.price * item.quantity | number:'1.2-2' }}</p>
                    <button class="remove-btn" (click)="removeItem(item)">Remove</button>
                  </div>
                </div>
              }
            </div>
            
            <!-- Cart summary -->
            <div class="cart-summary card">
              <h2>Order Summary</h2>
              
              <div class="summary-row">
                <span>Subtotal ({{ itemCount$ | async }} items)</span>
                <span>\${{ subtotal$ | async | number:'1.2-2' }}</span>
              </div>
              
              <div class="summary-row">
                <span>Estimated Tax</span>
                <span>\${{ tax$ | async | number:'1.2-2' }}</span>
              </div>
              
              <div class="summary-row">
                <span>Shipping</span>
                @if ((subtotal$ | async)! >= 35) {
                  <span>FREE</span>
                } @else {
                  <span>\$5.99</span>
                }
              </div>
              
              <hr>
              
              <div class="summary-row total">
                <span>Total</span>
                <span>\${{ total$ | async | number:'1.2-2' }}</span>
              </div>
              
              <button class="btn btn-primary checkout-btn">Proceed to Checkout</button>
              
              <!-- Promo code section -->
              <div class="promo-section">
                <input 
                  type="text" 
                  placeholder="Enter promo code" 
                  [(ngModel)]="promoCode"
                  class="promo-input">
                <button class="btn apply-btn" (click)="applyPromo()">Apply</button>
              </div>
            </div>
          </div>
        }
      }
    </div>
  `,
  styles: [`
    .cart-page h1 {
      margin-bottom: 24px;
      color: var(--walmart-dark);
    }
    .empty-cart {
      text-align: center;
      padding: 48px;
    }
    .empty-cart-icon {
      font-size: 64px;
      margin-bottom: 16px;
    }
    .empty-cart h2 {
      color: var(--walmart-dark);
      margin-bottom: 8px;
    }
    .empty-cart p {
      color: #666;
      margin-bottom: 24px;
    }
    .cart-content {
      display: grid;
      grid-template-columns: 1fr 350px;
      gap: 24px;
    }
    .cart-item {
      display: flex;
      gap: 16px;
      padding: 16px;
    }
    .item-image {
      width: 120px;
      height: 120px;
      object-fit: cover;
      border-radius: 4px;
    }
    .item-details {
      flex: 1;
    }
    .item-details h3 {
      margin: 0 0 8px;
      color: var(--walmart-dark);
    }
    .item-price {
      color: #666;
      margin-bottom: 12px;
    }
    .quantity-controls {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .qty-btn {
      width: 32px;
      height: 32px;
      border: 1px solid #ddd;
      background: white;
      border-radius: 4px;
      cursor: pointer;
      font-size: 18px;
    }
    .qty-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .quantity {
      font-weight: bold;
      min-width: 24px;
      text-align: center;
    }
    .item-actions {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      justify-content: space-between;
    }
    .item-total {
      font-size: 18px;
      font-weight: bold;
      color: var(--walmart-dark);
    }
    .remove-btn {
      background: none;
      border: none;
      color: var(--walmart-blue);
      cursor: pointer;
      text-decoration: underline;
    }
    .cart-summary {
      height: fit-content;
      position: sticky;
      top: 88px;
    }
    .cart-summary h2 {
      margin: 0 0 16px;
      color: var(--walmart-dark);
    }
    .summary-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 12px;
    }
    .summary-row.total {
      font-size: 20px;
      font-weight: bold;
      color: var(--walmart-dark);
    }
    hr {
      border: none;
      border-top: 1px solid #eee;
      margin: 16px 0;
    }
    .checkout-btn {
      width: 100%;
      margin: 16px 0;
    }
    .promo-section {
      display: flex;
      gap: 8px;
    }
    .promo-input {
      flex: 1;
      padding: 8px 12px;
      border: 1px solid #ddd;
      border-radius: 4px;
    }
    .apply-btn {
      background: #f5f5f5;
      border: 1px solid #ddd;
    }
    @media (max-width: 768px) {
      .cart-content {
        grid-template-columns: 1fr;
      }
      .cart-summary {
        position: static;
      }
    }
  `]
})
export class CartComponent implements OnInit {
  cartItems$!: Observable<CartItem[]>;
  subtotal$!: Observable<number>;
  tax$!: Observable<number>;
  total$!: Observable<number>;
  itemCount$!: Observable<number>;
  promoCode = '';

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartItems$ = this.cartService.getCart();
    
    this.subtotal$ = this.cartItems$.pipe(
      map(items => items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0))
    );
    
    this.tax$ = this.subtotal$.pipe(
      map(subtotal => subtotal * 0.08)
    );
    
    this.total$ = this.subtotal$.pipe(
      map(subtotal => {
        const tax = subtotal * 0.08;
        const shipping = subtotal >= 35 ? 0 : 5.99;
        return subtotal + tax + shipping;
      })
    );
    
    this.itemCount$ = this.cartItems$.pipe(
      map(items => items.reduce((sum, item) => sum + item.quantity, 0))
    );
  }

  increaseQuantity(item: CartItem): void {
    this.cartService.updateQuantity(item.product.id, item.quantity + 1);
  }

  decreaseQuantity(item: CartItem): void {
    if (item.quantity > 1) {
      this.cartService.updateQuantity(item.product.id, item.quantity - 1);
    }
  }

  removeItem(item: CartItem): void {
    this.cartService.removeFromCart(item.product.id);
  }

  applyPromo(): void {
    console.log('Applying promo code:', this.promoCode);
  }
}
