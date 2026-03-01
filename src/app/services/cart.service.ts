import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product } from './product.service';

export interface CartItem {
  product: Product;
  quantity: number;
}

/**
 * Cart Service - Manages shopping cart state
 * 
 * MIGRATION NOTE: In Angular 18:
 * - Consider using signals for reactive state management
 * - BehaviorSubject pattern still works but signals are preferred for new code
 */
@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = new BehaviorSubject<CartItem[]>([]);

  constructor() {
    this.loadCartFromStorage();
  }

  /**
   * Returns observable of cart items
   */
  getCart(): Observable<CartItem[]> {
    return this.cartItems.asObservable();
  }

  /**
   * Adds a product to the cart
   */
  addToCart(product: Product): void {
    const currentItems = this.cartItems.value;
    const existingItem = currentItems.find(item => item.product.id === product.id);

    if (existingItem) {
      this.updateQuantity(product.id, existingItem.quantity + 1);
    } else {
      const newItems = [...currentItems, { product, quantity: 1 }];
      this.cartItems.next(newItems);
      this.saveCartToStorage(newItems);
    }
  }

  /**
   * Removes a product from the cart
   */
  removeFromCart(productId: number): void {
    const currentItems = this.cartItems.value;
    const newItems = currentItems.filter(item => item.product.id !== productId);
    this.cartItems.next(newItems);
    this.saveCartToStorage(newItems);
  }

  /**
   * Updates the quantity of a cart item
   */
  updateQuantity(productId: number, quantity: number): void {
    const currentItems = this.cartItems.value;
    const newItems = currentItems.map(item => 
      item.product.id === productId 
        ? { ...item, quantity: Math.max(1, quantity) }
        : item
    );
    this.cartItems.next(newItems);
    this.saveCartToStorage(newItems);
  }

  /**
   * Clears all items from the cart
   */
  clearCart(): void {
    this.cartItems.next([]);
    localStorage.removeItem('cart');
  }

  /**
   * Gets the total number of items in the cart
   */
  getItemCount(): Observable<number> {
    return this.cartItems.pipe(
      map(items => items.reduce((sum, item) => sum + item.quantity, 0))
    );
  }

  /**
   * Gets the cart subtotal
   */
  getSubtotal(): Observable<number> {
    return this.cartItems.pipe(
      map(items => items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0))
    );
  }

  private loadCartFromStorage(): void {
    try {
      const stored = localStorage.getItem('cart');
      if (stored) {
        const items = JSON.parse(stored) as CartItem[];
        this.cartItems.next(items);
      }
    } catch (error) {
      console.error('Error loading cart from storage:', error);
    }
  }

  private saveCartToStorage(items: CartItem[]): void {
    try {
      localStorage.setItem('cart', JSON.stringify(items));
    } catch (error) {
      console.error('Error saving cart to storage:', error);
    }
  }
}
