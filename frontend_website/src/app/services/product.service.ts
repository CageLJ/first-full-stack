import {inject, Injectable, signal} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Product} from '../models/product.model';
import {environment} from '../../environments/environment';
import {Category} from '../models/category';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private httpClient = inject(HttpClient);
  private products = signal<Product[]>([])
  private product = signal<Product | undefined>(undefined)

  constructor() {
    // this.loadProducts();
  }

  public getProducts() {
    return this.products.asReadonly();
  }
  public getProduct(id: number) {
    this.loadSingleProduct(id)
    return this.product.asReadonly();
  }

  public loadProducts() {
    console.log('Load Products');
    this.httpClient.get<Product[]>(
      environment.apiUrl + '/products',
    ).subscribe({
      next: (responseData: Product[]) => {
        console.log("data", responseData);
        this.products.set(responseData);
        console.log("products:", this.products());
      },
      error: (error) => {
        console.log("i hav error")
      }
    })
    console.log("data loading done")
  }

  public loadSingleProduct(id: number){
    return this.httpClient.get<Product>(
      environment.apiUrl + '/products/' + id,
    )
  }

  public loadCategory(id: number){
    return this.httpClient.get<Category>(
      environment.apiUrl + '/categories/' + id,
    )
  }
}
