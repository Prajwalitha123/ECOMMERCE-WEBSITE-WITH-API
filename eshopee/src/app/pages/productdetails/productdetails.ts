import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ApiService } from '../../api-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [],
  templateUrl: './productdetails.html',
})
export class ProductDetail {
  product: any;
id: any;

  constructor(private api: ApiService, private cdr: ChangeDetectorRef, private ar: ActivatedRoute){}

  ngOnInit(){
    this.id=this.ar.snapshot.params['id'];
    this.api.getSingleProduct(this.id).subscribe((res:any)=>{
      this.product= res;
      this.cdr.detectChanges()
    })

  }
}