import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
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
  searchTerm = "";

  public products: ProductModule[] = [] ;
  constructor(private http: HttpClient, private cdr: ChangeDetectorRef){
    
  }

  ngOnInit(): void {
    this.http.get<ProductModule[]>("http://localhost:8082/api/products").subscribe({
      next: data =>{ this.products=data;
        
        console.log(data)
        this.cdr.detectChanges();
      },
      error : err => {console.log("il existe un ereeur en ,otre application, c'est " +err.text)}
    })
    
  }

  get filteredProducts() : ProductModule[]{

    const search = this.searchTerm.trim().toLowerCase();

    return this.products.filter(product =>
      product.name.toLowerCase().includes(search)
    );

  }
}
