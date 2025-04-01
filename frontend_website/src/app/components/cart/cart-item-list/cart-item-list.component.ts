import {Component, inject} from '@angular/core';
import {CartItemComponent} from '../cart-item/cart-item.component';
import {PriceTotalComponent} from '../price-total/price-total.component';
import {ProductComponent} from '../../product-stuff/product/product.component';
import {CartService} from '../../../services/cart.service';

@Component({
  selector: 'app-cart-item-list',
  imports: [
    CartItemComponent,
  ],
  templateUrl: './cart-item-list.component.html',
  styleUrl: './cart-item-list.component.scss'
})
export class CartItemListComponent {
  cartService = inject(CartService);
  protected cartProducts = this.cartService.getCart();



}
