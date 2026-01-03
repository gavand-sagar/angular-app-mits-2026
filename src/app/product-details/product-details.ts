import { AsyncPipe, JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-details',
  imports: [AsyncPipe,JsonPipe],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {
  productId:string = ''
  product:any;
  constructor(private route:ActivatedRoute,private http:HttpClient){
    const id = this.route.snapshot.paramMap.get('id');
    if(id){
      this.productId = id;
      // API CALL to retrive Data for give product Id
      this.product = this.http.get(`https://dummyjson.com/products/${id}`)
      // .subscribe(x=>{
      //   this.product = x;
      //   console.log(this.product)
      // })
    }
    
  }
}
