import {Component, inject, OnInit} from '@angular/core';
import {ProductComponent} from '../product-stuff/product/product.component';
import {ProductService} from '../../services/product.service';

@Component({
  selector: 'app-featured-products',
  imports: [
    ProductComponent
  ],
  templateUrl: './featured-products.component.html',
  styleUrl: './featured-products.component.scss'
})
export class FeaturedProductsComponent implements OnInit {
  private productService = inject(ProductService);
  protected products = this.productService.getProducts();

  ngOnInit() {
    this.productService.loadProducts();
  }
}
