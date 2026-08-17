import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product, ProductResponse } from '../../models/product';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss'
})
export class ProductListComponent implements OnInit {

  products: Product[] = [];
  selectedProduct: Product | null = null;
  searchText: string = '';
  errorMessage: string = '';
  isLoaded: boolean = false;

  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.errorMessage = '';
    this.searchText = '';

    this.productService.getProducts().subscribe({
      next: (response: ProductResponse) => {
        this.products = response?.products || [];
        this.isLoaded = true;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.errorMessage = 'Failed to load products. Please try again.';
        this.isLoaded = true;
        this.cdr.markForCheck();
        console.error('Error loading products:', err);
      }
    });
  }

  searchProducts(): void {
    if (!this.searchText.trim()) {
      this.loadProducts();
      return;
    }

    this.errorMessage = '';

    this.productService.searchProducts(this.searchText).subscribe({
      next: (response: ProductResponse) => {
        this.products = response?.products || [];
        this.isLoaded = true;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.errorMessage = 'Search failed. Please try again.';
        this.isLoaded = true;
        this.cdr.markForCheck();
        console.error('Error searching products:', err);
      }
    });
  }

  getProductById(id: number): void {
    this.errorMessage = '';

    this.productService.getProductById(id).subscribe({
      next: (product: Product) => {
        this.selectedProduct = product;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.errorMessage = `Failed to get product #${id}.`;
        this.cdr.markForCheck();
        console.error('Error getting product by id:', err);
      }
    });
  }

  clearSelectedProduct(): void {
    this.selectedProduct = null;
  }

  addProduct(): void {
    const newProduct: Partial<Product> = {
      title: 'New Demo Product',
      price: 29.99,
      description: 'A sample product added via Angular HttpClient',
      category: 'electronics'
    };

    this.errorMessage = '';

    this.productService.addProduct(newProduct).subscribe({
      next: (product: Product) => {
        this.products.unshift(product);
        this.cdr.markForCheck();
        alert(`Product "${product.title}" added successfully!`);
      },
      error: (err) => {
        this.errorMessage = 'Failed to add product.';
        this.cdr.markForCheck();
        console.error('Error adding product:', err);
      }
    });
  }

  updateProduct(product: Product): void {
    const updatedTitle = prompt('Enter updated title:', product.title);
    if (!updatedTitle) return;

    this.errorMessage = '';

    this.productService.updateProduct(product.id, { title: updatedTitle }).subscribe({
      next: (updatedProduct: Product) => {
        const index = this.products.findIndex(p => p.id === product.id);
        if (index !== -1) {
          this.products[index] = { ...this.products[index], ...updatedProduct };
        }
        if (this.selectedProduct?.id === product.id) {
          this.selectedProduct = { ...this.selectedProduct, ...updatedProduct };
        }
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.errorMessage = 'Failed to update product.';
        this.cdr.markForCheck();
        console.error('Error updating product:', err);
      }
    });
  }

  deleteProduct(product: Product): void {
    if (!confirm(`Are you sure you want to delete "${product.title}"?`)) return;

    this.errorMessage = '';

    this.productService.deleteProduct(product.id).subscribe({
      next: () => {
        this.products = this.products.filter(p => p.id !== product.id);
        if (this.selectedProduct?.id === product.id) {
          this.selectedProduct = null;
        }
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.errorMessage = 'Failed to delete product.';
        this.cdr.markForCheck();
        console.error('Error deleting product:', err);
      }
    });
  }
}

export { ProductListComponent as ProductList };