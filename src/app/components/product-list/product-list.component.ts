import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService, Product } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="product-page">
      <h1>Featured Products</h1>
      
      <!-- Loading state -->
      @if (loading) {
        <div class="loading">
          <div class="spinner"></div>
          <p>Loading products...</p>
        </div>
      }
      
      <!-- Error state -->
      @if (error) {
        <div class="error-message">
          <p>{{ error }}</p>
          <button class="btn btn-primary" (click)="loadProducts()">Try Again</button>
        </div>
      }
      
      <!-- Products grid -->
      @if (!loading && !error) {
        <div class="products-grid">
          @for (product of products; track product.id) {
            <div class="product-card card">
              <img [src]="product.imageUrl" [alt]="product.name" class="product-image">
              <div class="product-info">
                <h3>{{ product.name }}</h3>
                <p class="product-description">{{ product.description }}</p>
                
                <!-- Price with sale -->
                <div class="price-container">
                  @if (product.salePrice) {
                    <span class="sale-price">
                      <span class="original-price">\${{ product.price | number:'1.2-2' }}</span>
                      \${{ product.salePrice | number:'1.2-2' }}
                    </span>
                  } @else {
                    <span class="price">\${{ product.price | number:'1.2-2' }}</span>
                  }
                </div>
                
                <!-- Stock status -->
                <div class="stock-status">
                  @switch (product.stockStatus) {
                    @case ('in_stock') {
                      <span class="in-stock">In Stock</span>
                    }
                    @case ('low_stock') {
                      <span class="low-stock">Only {{ product.stockCount }} left!</span>
                    }
                    @case ('out_of_stock') {
                      <span class="out-of-stock">Out of Stock</span>
                    }
                    @default {
                      <span class="checking">Checking availability...</span>
                    }
                  }
                </div>
                
                <!-- Add to cart button -->
                <button 
                  class="btn btn-primary add-to-cart"
                  [disabled]="product.stockStatus === 'out_of_stock'"
                  (click)="addToCart(product)">
                  Add to Cart
                </button>
              </div>
            </div>
          }
        </div>
      }
      
      <!-- Empty state -->
      @if (!loading && !error && products.length === 0) {
        <div class="empty-state">
          <p>No products available at this time.</p>
        </div>
      }
    </div>
  `,
  styles: [`
    .product-page h1 {
      margin-bottom: 24px;
      color: var(--walmart-dark);
    }
    .loading {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 48px;
    }
    .spinner {
      width: 40px;
      height: 40px;
      border: 4px solid #f3f3f3;
      border-top: 4px solid var(--walmart-blue);
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    .error-message {
      text-align: center;
      padding: 24px;
      color: #d32f2f;
    }
    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 24px;
    }
    .product-card {
      display: flex;
      flex-direction: column;
    }
    .product-image {
      width: 100%;
      height: 200px;
      object-fit: cover;
      border-radius: 4px 4px 0 0;
    }
    .product-info {
      padding: 16px;
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    .product-info h3 {
      margin: 0 0 8px;
      color: var(--walmart-dark);
    }
    .product-description {
      color: #666;
      font-size: 14px;
      flex: 1;
    }
    .price-container {
      margin: 12px 0;
    }
    .price, .sale-price {
      font-size: 20px;
      font-weight: bold;
      color: var(--walmart-dark);
    }
    .original-price {
      text-decoration: line-through;
      color: #999;
      font-size: 14px;
      margin-right: 8px;
    }
    .stock-status {
      font-size: 14px;
      margin-bottom: 12px;
    }
    .in-stock { color: #2e7d32; }
    .low-stock { color: #f57c00; }
    .out-of-stock { color: #d32f2f; }
    .add-to-cart {
      width: 100%;
    }
    .empty-state {
      text-align: center;
      padding: 48px;
      color: #666;
    }
  `]
})
export class ProductListComponent implements OnInit, OnDestroy {
  products: Product[] = [];
  loading = true;
  error: string | null = null;
  private destroy$ = new Subject<void>();

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadProducts(): void {
    this.loading = true;
    this.error = null;
    
    this.productService.getProducts()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (products) => {
          this.products = products;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Failed to load products. Please try again.';
          this.loading = false;
          console.error('Error loading products:', err);
        }
      });
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
  }

  trackByProductId(index: number, product: Product): number {
    return product.id;
  }
}
