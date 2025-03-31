import { Injectable } from '@angular/core';
import {CartProduct} from '../models/cartproduct.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartProducts: CartProduct[] = []
  private totalCartPrice: number = 0;
  // add to cart
  public addToCart(product: CartProduct) {
    this.cartProducts.push(product);

  }
  // save to local storage
  public saveToCart() {
    console.log(this.cartProducts);
    localStorage.setItem('cartProducts', JSON.stringify(this.cartProducts));
  }

  public loadCart() {
    const jsonCartProducts = localStorage.getItem('cartProducts');
    if (jsonCartProducts !== null) {
      this.cartProducts = JSON.parse(jsonCartProducts);
      console.log("cart loaded");
    }
  }

  // remove from cart
  public removeCartProduct(id: number): void {
    this.cartProducts.splice(id, 1);
  }

  // show total cost in cart

  public cartTotal(): number {
    for (let i = 0; i < this.cartProducts.length; i++) {
      this.totalCartPrice += this.cartProducts[i].price;
    }

    return this.totalCartPrice
  }



  constructor() { }
}
