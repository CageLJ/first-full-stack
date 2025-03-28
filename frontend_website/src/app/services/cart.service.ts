import { Injectable } from '@angular/core';
import {CartProduct} from '../models/cartproduct.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartproducts: CartProduct[] = []
  private totalCartPrice: number = 0;
  // add to cart


  // remove from cart
  public removeCartProduct(id: number): void {
    this.cartproducts.splice(id, 1);
  }

  // show total cost in cart

  public cartTotal(): number {
    for (let i = 0; i < this.cartproducts.length; i++) {
      this.totalCartPrice += this.cartproducts[i].price;
    }

    return this.totalCartPrice
  }



  constructor() { }
}
