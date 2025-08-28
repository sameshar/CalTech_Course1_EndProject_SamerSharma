import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, NgForm, NG_VALUE_ACCESSOR, ControlContainer } from '@angular/forms';
import { AppModule } from '../app.module';
import { ClientListComponent } from '../client-list/client-list.component';
import { Router } from '@angular/router';


@Component({
  selector: 'app-client-form',
  templateUrl: './client-form.component.html',
  styleUrls: ['./client-form.component.css']
})


export class ClientFormComponent {
  constructor(private router: Router) {}

additem(contactForm:any) {
  let itemgroup:any = contactForm.value;
  this.clientList.push(contactForm.value);
}

clientList: any[] = [];

onSubmit(contactForm:any) {
    console.log(contactForm.value);
    this.additem(contactForm); 
  }

removeItem(i:number) {
  this.clientList.splice(i, 1);
  console.log(this.clientList);
}

}