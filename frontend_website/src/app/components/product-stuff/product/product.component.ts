import {Component, computed, Input} from '@angular/core';
import {Product} from '../../../models/product.model';
import {MatCard, MatCardActions, MatCardContent, MatCardImage} from '@angular/material/card';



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
  @Input({required: true}) product!: Product;
  imagePath = computed(() => "assets/images/" + this.product.image);
}


