import { Component, Input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './card.html',
})
export class Card {
  @Input() product: any;

  constructor(private router: Router) {}

  goToDetail() {
    this.router.navigate(['/product', this.product.id]);
  }
}