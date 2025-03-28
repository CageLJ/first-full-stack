import {inject, Injectable, signal} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Product} from '../models/product.model';
import {environment} from '../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private httpClient = inject(HttpClient);
  private products = signal<Product[]>([])

  constructor() { }

  public getProducts() {
    return this.products.asReadonly();
  }

  public loadProducts() {
    this.httpClient.get<Product[]>(
      environment.apiUrl + '/products',
    ).subscribe({
      next: (responseData: Product[]) => {
        this.products.set(responseData);
      },
      error: (error) => {
        console.log("i hav error")
      }
    })
  }
}
