import { Component } from '@angular/core';
import {CartItemComponent} from '../cart-item/cart-item.component';
import {PriceTotalComponent} from '../price-total/price-total.component';

@Component({
  selector: 'app-cart-item-list',
  imports: [
    CartItemComponent,
    PriceTotalComponent
  ],
  templateUrl: './cart-item-list.component.html',
  styleUrl: './cart-item-list.component.scss'
})
export class CartItemListComponent {

}
