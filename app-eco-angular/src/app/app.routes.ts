import { Routes } from '@angular/router';
import { Product } from './product/product';
import { Customer } from './customer/customer';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    { path: "product", component: Product, canActivate: [authGuard],data: {roles:['admin']}  },
    {path:"customer", component:Customer}
];
