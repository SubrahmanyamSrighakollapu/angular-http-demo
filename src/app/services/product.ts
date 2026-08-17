import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product, ProductResponse } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private readonly apiUrl = 'https://dummyjson.com/products';

  constructor(private http: HttpClient) { }

  // GET - Get all products
  getProducts(limit: number = 10, skip: number = 0): Observable<ProductResponse> {

    const params = new HttpParams()
      .set('limit', limit)
      .set('skip', skip);

    return this.http.get<ProductResponse>(
      this.apiUrl,
      { params }
    );
  }

  // GET - Get product by ID
  getProductById(id: number): Observable<Product> {

    return this.http.get<Product>(
      `${this.apiUrl}/${id}`
    );
  }

  // GET - Search products
  searchProducts(search: string): Observable<ProductResponse> {

    const params = new HttpParams()
      .set('q', search);

    return this.http.get<ProductResponse>(
      `${this.apiUrl}/search`,
      { params }
    );
  }

  // POST - Add product
  addProduct(product: Partial<Product>): Observable<Product> {

    return this.http.post<Product>(
      `${this.apiUrl}/add`,
      product
    );
  }

  // PUT - Update product
  updateProduct(
    id: number,
    product: Partial<Product>
  ): Observable<Product> {

    return this.http.put<Product>(
      `${this.apiUrl}/${id}`,
      product
    );
  }

  // DELETE - Delete product
  deleteProduct(id: number): Observable<Product> {

    return this.http.delete<Product>(
      `${this.apiUrl}/${id}`
    );
  }
}