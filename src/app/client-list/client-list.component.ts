import { Component, Input, OnInit } from '@angular/core';
import { ClientFormComponent } from '../client-form/client-form.component';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-client-list',
  templateUrl: './client-list.component.html',
  styleUrls: ['./client-list.component.css']
})
export class ClientListComponent implements OnInit {

@Input() clientList1: any[] = [];

constructor(private route: ActivatedRoute) {}

ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      if (params['data']) {
        this.clientList1 = JSON.parse(params['data']);
        console.log(this.clientList1);
      }
    });
  }



}
