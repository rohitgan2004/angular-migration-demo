import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProductService, Product } from './product.service';

/**
 * MIGRATION NOTE: In Angular 18:
 * - HttpClientTestingModule becomes provideHttpClient() + provideHttpClientTesting()
 * - Test patterns remain similar but setup changes
 */
describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductService]
    });
    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return mock products', (done) => {
    service.getProducts().subscribe(products => {
      expect(products.length).toBeGreaterThan(0);
      expect(products[0].name).toBeDefined();
      expect(products[0].price).toBeDefined();
      done();
    });
  });

  it('should search products by name', (done) => {
    service.searchProducts('TV').subscribe(products => {
      expect(products.length).toBeGreaterThan(0);
      expect(products[0].name.toLowerCase()).toContain('tv');
      done();
    });
  });

  it('should filter products by category', (done) => {
    service.getProductsByCategory('Electronics').subscribe(products => {
      products.forEach(product => {
        expect(product.category).toBe('Electronics');
      });
      done();
    });
  });
});
