import {Component, computed, inject, Input} from '@angular/core';
import {Product} from '../../../models/product.model';
import {MatCard, MatCardActions, MatCardContent, MatCardImage} from '@angular/material/card';
import {CartService} from '../../../services/cart.service';

@Component({
  selector: 'app-product',
  imports: [
    MatCardContent,
    MatCard,
    MatCardActions,
    MatCardImage
  ],
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss'
})
export class ProductComponent {
  cartService = inject(CartService);
  @Input({required: true}) product!: Product;
  imagePath = computed(() => "assets/images/" + this.product.image);

  protected onAddToCart(product: Product) {
    console.log('cartProducts:', this.cartService.cartProductsArray); // 🔍 Log the signal itself
    console.log('cartProducts()', this.cartService.cartProductsArray()); // 🔍 Log its current value
    console.log('typeof cartProducts:', typeof this.cartService.cartProductsArray); // 🔍 Should be "function"
    console.log('cartProducts.update:', this.cartService.cartProductsArray.update); // 🔍 Should NOT be undefined// Should not be undefined
    this.cartService.addToCart(product)
  }
}


