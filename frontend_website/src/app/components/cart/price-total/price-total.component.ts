import {Component, inject} from '@angular/core';
import {MatCard, MatCardActions, MatCardContent, MatCardImage} from '@angular/material/card';
import {CartService} from '../../../services/cart.service';

@Component({
  selector: 'app-price-total',
  imports: [
    MatCard,
    MatCardActions,
    MatCardContent,
    MatCardImage
  ],
  templateUrl: './price-total.component.html',
  styleUrl: './price-total.component.scss'
})
export class PriceTotalComponent {
  protected cartService = inject(CartService);
}
