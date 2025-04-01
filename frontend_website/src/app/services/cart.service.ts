import {computed, Injectable, signal} from '@angular/core';
import {CartProduct} from '../models/cartproduct.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  public cartProductsArray;
  public totalCartPrice;

  constructor() {
    this.cartProductsArray = signal<CartProduct[]>([]);
    this.totalCartPrice = signal<number>(0);
    this.loadCart();
  }

  // add to cart
  public addToCart(product: CartProduct) {
    console.log(product);
    this.cartProductsArray.update((cart) => [...cart, product]);
    console.log("product added:", product);
    this.saveToCart();
  }

  // save to local storage
  public saveToCart() {
    console.log(this.cartProductsArray);
    localStorage.setItem('cartProducts', JSON.stringify(this.cartProductsArray()));
    console.log("cart saved");
  }

  // load the cart
  public loadCart(): void {
    let tempCart: CartProduct[] = [];
    const jsonCartProducts = localStorage.getItem('cartProducts');
    if (jsonCartProducts !== null) {
      tempCart = JSON.parse(jsonCartProducts);
    }
    this.cartProductsArray.set(tempCart);
    console.log("cart loaded");
  }

  // remove from cart
  public removeCartProduct(id: number): void {
    // remove shit from da cart
    this.saveToCart();
  }

  // cart total
  public cartTotal = computed(() =>
    this.cartProductsArray().reduce((total, product) => total + product.price, 0).toFixed(2)
  );

  // whipe cart
  public removeCart(): void {
    this.cartProductsArray.set([]);
    console.log("cart removed");
    this.saveToCart()
  }

  public getCartTotal() {
    return this.cartTotal;
  }

  public getCart() {
    return this.cartProductsArray;
  }
}
