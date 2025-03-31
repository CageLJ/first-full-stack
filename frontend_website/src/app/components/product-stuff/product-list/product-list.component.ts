import {Component, inject, OnInit, signal} from '@angular/core';
import {ProductComponent} from '../product/product.component';
import {DUMMY_PRODUCTS} from '../../../dummy-products';
import {ProductService} from '../../../services/product.service';
import {Product} from '../../../models/product.model';


@Component({
  selector: 'app-product-list',
  imports: [ProductComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent implements OnInit {
  private productService = inject(ProductService);
  protected products = this.productService.getProducts();

  ngOnInit() {
    this.productService.loadProducts();
  }
}
