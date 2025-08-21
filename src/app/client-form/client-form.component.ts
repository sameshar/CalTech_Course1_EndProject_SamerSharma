import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, NgForm, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-client-form',
  templateUrl: './client-form.component.html',
  styleUrls: ['./client-form.component.css']
})
export class ClientFormComponent {
   
  clientForm = {
    companyName : "",
    firstName : "",
    lastName : "",
    phoneNumber : "",
    emailAddress : ""
}

// onSubmit(): void {
//   console.log(this.clientForm);
// }

onSubmit(contactForm:any) {
    console.log(contactForm.value);
  }

}