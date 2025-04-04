import {Component, computed, inject, Input} from '@angular/core';
import {Product} from '../../../models/product.model';
import {MatCard, MatCardActions, MatCardContent, MatCardImage} from '@angular/material/card';
import {CartService} from '../../../services/cart.service';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [
    MatCardContent,
    MatCard,
    MatCardActions,
    MatCardImage,
    RouterLink
  ],
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss'
})
export class ProductComponent {
  cartService = inject(CartService);
  @Input({required: true}) product!: Product;
  imagePath = computed(() => "assets/images/" + this.product.image);

  protected onAddToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}


