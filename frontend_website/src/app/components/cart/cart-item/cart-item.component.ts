import {Component, computed, inject, Input} from '@angular/core';
import {MatCard, MatCardActions, MatCardContent, MatCardImage} from '@angular/material/card';
import {CartService} from '../../../services/cart.service';
import {CartProduct} from '../../../models/cartproduct.model';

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
  @Input({required: true}) cartProduct!: CartProduct;
  protected cartService = inject(CartService);
  imagePath = computed(() => "assets/images/" + this.cartProduct.image);

}
