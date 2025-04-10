import {Component, inject, input, OnInit, signal} from '@angular/core';
import {HeaderComponent} from '../../components/header/header.component';
import {ProductComponent} from '../../components/product-stuff/product/product.component';
import {ProductService} from '../../services/product.service';
import {Category} from '../../models/category';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-category-page',
  imports: [
    HeaderComponent,
    ProductComponent
  ],
  templateUrl: './category-page.component.html',
  styleUrl: './category-page.component.scss'
})
export class CategoryPageComponent implements OnInit {
  productService = inject(ProductService);
  private route = inject(ActivatedRoute);
  protected category = signal<Category | undefined>(undefined);
  categoryId: number | null = null;

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.categoryId = Number(params['id']);
      this.loadData()

    });

  }

  protected loadData(): void {
    this.productService.loadCategory(this.categoryId!).subscribe({
      next: (responseData: Category) => {
        this.category.set(responseData);
      },
      error: (error) => {
        console.log("i hav error")
      }})
  }
}
