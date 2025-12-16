import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Apiservice } from '../apiservice';


@Component({
  selector: 'app-single-listview',
  templateUrl: './single-listview.html',
  styleUrls: ['./single-listview.css'],
})
export class SingleListview implements OnInit {

  singleproduct: any;

  constructor(private route: ActivatedRoute, private apiservice: Apiservice, private cdr: ChangeDetectorRef) { }


  ngOnInit() {
    //parameter mapping
    const productid = this.route.snapshot.paramMap.get('titleid');
    if (productid) {
      this.apiservice.getsingleProducts(productid).subscribe((data: any) => {
        this.singleproduct = data;
        console.log(data);
        this.cdr.detectChanges();
      }
      );

    }
  }
}


