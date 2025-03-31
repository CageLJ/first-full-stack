import {Component, inject, OnInit} from '@angular/core';
import {HeaderComponent} from '../../components/header/header.component';
import {CartItemListComponent} from '../../components/cart/cart-item-list/cart-item-list.component';
import {PriceTotalComponent} from '../../components/cart/price-total/price-total.component';
import {CartService} from '../../services/cart.service';

@Component({
  selector: 'app-cart-page',
  imports: [
    HeaderComponent,
    CartItemListComponent,
    PriceTotalComponent
  ],
  templateUrl: './cart-page.component.html',
  styleUrl: './cart-page.component.scss'
})
export class CartPageComponent implements OnInit {
  cartService = inject(CartService);

  ngOnInit(): void {
    this.cartService.loadCart()
  }


}
