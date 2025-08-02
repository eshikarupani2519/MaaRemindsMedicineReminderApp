import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-forgot-pw',
  templateUrl: './forgot-pw.component.html',
  styleUrls: ['./forgot-pw.component.css']
})
export class ForgotPWComponent {
forgotPWForm=new FormGroup({
  email:new FormControl('',[Validators.required,Validators.email])
})
getFormControl(name:string){
    return this.forgotPWForm.get(name)
  }
  isFormControlError(name: string) {
    return this.forgotPWForm.get(name)?.invalid && this.forgotPWForm.get(name)?.dirty
  }
  isEmailValid(email: string) {
    return this.forgotPWForm.get(email)?.invalid && this.forgotPWForm.get(email)?.touched
  }
  isEmailRequired(name: string) {
    return this.forgotPWForm.get(name)?.touched && this.forgotPWForm.get(name)?.errors?.['required']
  }
 submitForm(){
    console.log(this.forgotPWForm.value)

    // this.validateLogin(this.forgotPWForm.get('username')?.value,
    // this.forgotPWForm.get('password')?.value)
  }

}
