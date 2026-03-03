import { TestBed } from '@angular/core/testing';
import { CartService, CartItem } from './cart.service';
import { Product } from './product.service';

describe('CartService', () => {
  let service: CartService;
  
  const mockProduct: Product = {
    id: 1,
    name: 'Test Product',
    description: 'Test description',
    price: 99.99,
    imageUrl: 'test.jpg',
    stockStatus: 'in_stock',
    category: 'Test'
  };

  beforeEach(() => {
    localStorage.clear();
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add item to cart', (done) => {
    service.addToCart(mockProduct);
    
    service.getCart().subscribe(items => {
      expect(items.length).toBe(1);
      expect(items[0].product.id).toBe(mockProduct.id);
      expect(items[0].quantity).toBe(1);
      done();
    });
  });

  it('should increase quantity when adding existing item', (done) => {
    service.addToCart(mockProduct);
    service.addToCart(mockProduct);
    
    service.getCart().subscribe(items => {
      expect(items.length).toBe(1);
      expect(items[0].quantity).toBe(2);
      done();
    });
  });

  it('should remove item from cart', (done) => {
    service.addToCart(mockProduct);
    service.removeFromCart(mockProduct.id);
    
    service.getCart().subscribe(items => {
      expect(items.length).toBe(0);
      done();
    });
  });

  it('should update item quantity', (done) => {
    service.addToCart(mockProduct);
    service.updateQuantity(mockProduct.id, 5);
    
    service.getCart().subscribe(items => {
      expect(items[0].quantity).toBe(5);
      done();
    });
  });

  it('should not allow quantity below 1', (done) => {
    service.addToCart(mockProduct);
    service.updateQuantity(mockProduct.id, 0);
    
    service.getCart().subscribe(items => {
      expect(items[0].quantity).toBe(1);
      done();
    });
  });

  it('should clear cart', (done) => {
    service.addToCart(mockProduct);
    service.clearCart();
    
    service.getCart().subscribe(items => {
      expect(items.length).toBe(0);
      done();
    });
  });
});
