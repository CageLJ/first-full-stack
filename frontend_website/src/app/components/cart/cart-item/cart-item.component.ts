import {Component, inject} from '@angular/core';
import {MatCard, MatCardActions, MatCardContent, MatCardImage} from '@angular/material/card';
import {CartService} from '../../../services/cart.service';

@Component({
  selector: 'app-cart-item',
  imports: [
    MatCard,
    MatCardActions,
    MatCardContent,
    MatCardImage
  ],
  templateUrl: './cart-item.component.html',
  styleUrl: './cart-item.component.scss'
})
export class CartItemComponent {
  protected cartService = inject(CartService);

}
