import { ChangeDetectorRef, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Apiservice } from '../../apiservice';

@Component({
  selector: 'app-card',
  imports: [RouterLink],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class card {
  products: any[] = [];
  constructor(private apiservice: Apiservice, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.apiservice.getProducts().subscribe((data: any) => {
      this.products = data.products;
      this.cdr.detectChanges();
    });
  }
}
