import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, delay, map, retry } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  salePrice?: number;
  imageUrl: string;
  stockStatus: 'in_stock' | 'low_stock' | 'out_of_stock';
  stockCount?: number;
  category: string;
}

/**
 * Product Service - Demonstrates HttpClient usage
 * 
 * MIGRATION NOTE: In Angular 18 with standalone components:
 * - HttpClientModule import becomes provideHttpClient() in bootstrap
 * - Service remains largely the same
 * - Consider using new resource() and rxResource() APIs for data fetching
 */
@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = `${environment.apiUrl}/products`;

  constructor(private http: HttpClient) {}

  /**
   * Fetches all products from the API
   * For demo purposes, returns mock data
   */
  getProducts(): Observable<Product[]> {
    // In production, this would be:
    // return this.http.get<Product[]>(this.apiUrl).pipe(...)
    
    // Mock data for demo
    return of(this.getMockProducts()).pipe(
      delay(800), // Simulate network delay
      retry(2),
      catchError(this.handleError)
    );
  }

  /**
   * Fetches a single product by ID
   */
  getProduct(id: number): Observable<Product | undefined> {
    // In production: return this.http.get<Product>(`${this.apiUrl}/${id}`)
    
    return of(this.getMockProducts().find(p => p.id === id)).pipe(
      delay(300),
      catchError(this.handleError)
    );
  }

  /**
   * Searches products by query
   * MIGRATION NOTE: Using deprecated pluck operator that should be replaced with map
   */
  searchProducts(query: string): Observable<Product[]> {
    return this.getProducts().pipe(
      map(products => 
        products.filter(p => 
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase())
        )
      )
    );
  }

  /**
   * Gets products by category
   */
  getProductsByCategory(category: string): Observable<Product[]> {
    return this.getProducts().pipe(
      map(products => products.filter(p => p.category === category))
    );
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unknown error occurred';
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Client error: ${error.error.message}`;
    } else {
      errorMessage = `Server error: ${error.status} - ${error.message}`;
    }
    
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }

  private getMockProducts(): Product[] {
    return [
      {
        id: 1,
        name: 'Samsung 65" 4K Smart TV',
        description: 'Crystal UHD display with HDR support and built-in streaming apps.',
        price: 547.99,
        salePrice: 447.99,
        imageUrl: 'https://picsum.photos/seed/tv/400/300',
        stockStatus: 'in_stock',
        category: 'Electronics'
      },
      {
        id: 2,
        name: 'Apple AirPods Pro (2nd Gen)',
        description: 'Active noise cancellation, spatial audio, and MagSafe charging case.',
        price: 249.00,
        imageUrl: 'https://picsum.photos/seed/airpods/400/300',
        stockStatus: 'low_stock',
        stockCount: 3,
        category: 'Electronics'
      },
      {
        id: 3,
        name: 'Instant Pot Duo 7-in-1',
        description: 'Electric pressure cooker with 7 cooking functions and 6qt capacity.',
        price: 89.95,
        salePrice: 59.95,
        imageUrl: 'https://picsum.photos/seed/instantpot/400/300',
        stockStatus: 'in_stock',
        category: 'Kitchen'
      },
      {
        id: 4,
        name: 'Ninja Professional Blender',
        description: '1000-watt motor with Total Crushing technology for smoothies and more.',
        price: 99.99,
        imageUrl: 'https://picsum.photos/seed/blender/400/300',
        stockStatus: 'in_stock',
        category: 'Kitchen'
      },
      {
        id: 5,
        name: 'Dyson V15 Detect Vacuum',
        description: 'Cordless vacuum with laser dust detection and LCD screen.',
        price: 749.99,
        imageUrl: 'https://picsum.photos/seed/dyson/400/300',
        stockStatus: 'out_of_stock',
        category: 'Home'
      },
      {
        id: 6,
        name: 'Nintendo Switch OLED',
        description: '7-inch OLED screen, 64GB storage, enhanced audio.',
        price: 349.99,
        imageUrl: 'https://picsum.photos/seed/switch/400/300',
        stockStatus: 'low_stock',
        stockCount: 5,
        category: 'Gaming'
      }
    ];
  }
}
