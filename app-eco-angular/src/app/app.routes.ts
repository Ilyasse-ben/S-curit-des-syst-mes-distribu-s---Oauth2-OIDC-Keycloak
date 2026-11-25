import { Routes } from '@angular/router';
import { Product } from './product/product';
import { Customer } from './customer/customer';

export const routes: Routes = [
    {path:"product", component:Product},
    {path:"customer", component:Customer}
];
