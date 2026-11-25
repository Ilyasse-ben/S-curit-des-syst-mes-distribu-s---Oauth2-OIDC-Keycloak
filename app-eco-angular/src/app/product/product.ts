import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface ProductModule {
  id: number;
  name: string;
  price: number;
  quantity: number;
}
@Component({
  selector: 'app-product',
  imports: [CommonModule, FormsModule ],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit{
  searchTerm = '';

  public products: ProductModule[] = [
    { id: 2, name: 'Smart Phone', price: 2000, quantity: 10 },
    { id: 3, name: 'Laptop', price: 7500, quantity: 5 },
    { id: 4, name: 'Headphones', price: 500, quantity: 20 }
  ];
  constructor(private http:HttpClient){}

  ngOnInit(): void {
    this.http.get<ProductModule []>("http//localhost:8082/api/products").subscribe({
      next: data =>{ this.products=data},
      error : err => {alert("il existe un ereeur en ,otre application, c'est " +err.text)}
    })
    
  }

  get filteredProducts() {
    return this.products.filter(product =>
      product.name.toLowerCase().includes(
        this.searchTerm.toLowerCase()
      )
    );
  }
}
