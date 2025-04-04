import {Routes} from '@angular/router';
import {HomePageComponent} from './pages/home-page/home-page.component';
import {LoginPageComponent} from './pages/login-page/login-page.component';
import {CartPageComponent} from './pages/cart-page/cart-page.component';
import {ProductPageComponent} from './pages/product-page/product-page.component';
import {IndividualProductPageComponent} from './pages/individual-product-page/individual-product-page.component';
import {AccountPageComponent} from './pages/account-page/account-page.component';
import {CategoryPageComponent} from './pages/category-page/category-page.component';

export const routes: Routes = [
  {path:"", component: HomePageComponent},
  {path:"products", component: ProductPageComponent},
  {path:"login", component:LoginPageComponent},
  {path:"cart", component:CartPageComponent},
  {path:"products/:id", component:IndividualProductPageComponent},
  {path:"account", component:AccountPageComponent},
  {path:"category/:id", component:CategoryPageComponent},
];
