import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-medicine',
  templateUrl: './add-medicine.component.html',
  styleUrls: ['./add-medicine.component.css']
})
export class AddMedicineComponent {
  addPill=new FormGroup({
    name:new FormControl("",[Validators.required]),
    startDate:new FormControl('',[Validators.required]),
    endDate:new FormControl('',[Validators.required]),
    frequency:new FormControl('',[Validators.required]),
    timing:new FormControl('',[Validators.required]),
    beforeOrAfterMeal:new FormControl('',[Validators.required]),
    quantityYouHave:new FormControl('',[Validators.required]),
    description:new FormControl('')
  })
getFormControl(name:string){
  return this.addPill.get(name);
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
    console.log(this.addPill.value)
    let value=this.addPill.value;
    // this.databaseService.insertUser(value);
    // console.log(this.databaseService.selectUsers())
    this.addPill.reset()
  }
}
