import {computed, Injectable, signal} from '@angular/core';
import {CartProduct} from '../models/cartproduct.model';
import {Product} from '../models/product.model';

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

  public checkOut(fullName:string, fullAdress:String):void {

    let orderProducts:Product[] = []
    const totalprice = this.cartTotal();

    for (let product of this.cartProductsArray()) {
      orderProducts.push(product);
    }
    this.removeCart()
    console.log("Under the name:", fullName);
    console.log("orderProducts:", orderProducts);
    console.log("to:", fullAdress);
    console.log("totalprice:", totalprice);

    // post naar api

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
  public cartTotal = computed(() =>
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
