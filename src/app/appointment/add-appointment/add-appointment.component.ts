import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-appointment',
  templateUrl: './add-appointment.component.html',
  styleUrls: ['./add-appointment.component.css']
})
export class AddAppointmentComponent {
addAppointment=new FormGroup({
    name:new FormControl("",[Validators.required]),
    clinicName:new FormControl("",[Validators.required]),
    Date:new FormControl('',[Validators.required]),
    timing:new FormControl('',[Validators.required]),
    purpose:new FormControl('')
  })
getFormControl(name:string){
  return this.addAppointment.get(name);
}
isFormControlError(name:string){
  return this.getFormControl(name)?.errors?.['required'] && this.getFormControl(name)?.dirty
}
checkPassword()
{
  return this.getFormControl('password')?.value != this.getFormControl('confirmPassword')?.value
  && this.getFormControl('password')?.dirty && this.getFormControl('confirmPassword')?.dirty &&
  this.getFormControl('password')?.touched && this.getFormControl('confirmPassword')?.touched
}
 submitData(){
    console.log(this.addAppointment.value)
    let value=this.addAppointment.value;
    // this.databaseService.insertUser(value);
    // console.log(this.databaseService.selectUsers())
    this.addAppointment.reset()
  }
}
