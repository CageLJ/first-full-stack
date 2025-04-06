import {computed, inject, Injectable, Signal, signal} from '@angular/core';
import {CartProduct} from '../models/cartproduct.model';
import {Product} from '../models/product.model';
import {ResponseLoginData} from '../models/ResponseLoginData';
import {environment} from '../../environments/environment';
import {tap} from 'rxjs';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  public cartProductsArray;
  public totalCartPrice;
  private httpClient = inject(HttpClient)


  constructor() {
    this.cartProductsArray = signal<CartProduct[]>([]);
    this.totalCartPrice = signal<number>(0);
    this.loadCart();
  }

  public checkOut(nameUser:string, adress:String):void {
    // prepare product list and cart total for posting
    let products:Product[] = []
    const totalPrice:string = this.cartTotal();

    for (let product of this.cartProductsArray()) {
      products.push(product);
    }
    this.removeCart()

    // post to api
    this.httpClient.post(`${environment.apiUrl}/orders`, {
      adress,
      nameUser,
      totalPrice,
      products
    }).subscribe();
  }

  // add to cart
  public addToCart(product: CartProduct) {
    this.cartProductsArray.update((cart) => [...cart, product]);
    this.saveToCart();
  }

  // save to local storage
  public saveToCart() {
    localStorage.setItem('cartProducts', JSON.stringify(this.cartProductsArray()));
  }

  // load the cart
  public loadCart(): void {
    let tempCart: CartProduct[] = [];
    const jsonCartProducts = localStorage.getItem('cartProducts');
    if (jsonCartProducts !== null) {
      tempCart = JSON.parse(jsonCartProducts);
    }
    this.cartProductsArray.set(tempCart);
  }

  // cart total
  public cartTotal:Signal<string> = computed(() =>
    this.cartProductsArray().reduce((total, product) => total + product.price, 0).toFixed(2)
  );

  // wipe cart
  public removeCart(): void {
    this.cartProductsArray.set([]);
    this.saveToCart()
  }

  public getCartTotal() {
    return this.cartTotal;
  }

  public getCart() {
    return this.cartProductsArray;
  }
}
