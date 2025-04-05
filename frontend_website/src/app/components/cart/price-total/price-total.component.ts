import {Component, inject} from '@angular/core';
import {MatCard, MatCardActions, MatCardContent} from '@angular/material/card';
import {CartService} from '../../../services/cart.service';
import {RouterLink} from '@angular/router';
import {LoginService} from '../../../services/login.service';

@Component({
  selector: 'app-price-total',
  imports: [
    MatCard,
    MatCardActions,
    MatCardContent,
    RouterLink,
  ],
  templateUrl: './price-total.component.html',
  styleUrl: './price-total.component.scss'
})
export class PriceTotalComponent{
  protected cartService = inject(CartService);
  protected loginService = inject(LoginService);

  constructor() {
    console.log(this.cartService.cartProductsArray());
    console.log(this.loginService.isLoggedIn());
  }
  protected get cartTotal() {
    return this.cartService.getCartTotal();

  }


}
