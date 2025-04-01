import {Component, inject, OnInit} from '@angular/core';
import {MatCard, MatCardActions, MatCardContent, MatCardImage} from '@angular/material/card';
import {CartService} from '../../../services/cart.service';

@Component({
  selector: 'app-price-total',
  imports: [
    MatCard,
    MatCardActions,
    MatCardContent,
  ],
  templateUrl: './price-total.component.html',
  styleUrl: './price-total.component.scss'
})
export class PriceTotalComponent{
  protected cartService = inject(CartService);


  protected get cartTotal() {
    return this.cartService.getCartTotal();
  }


}
