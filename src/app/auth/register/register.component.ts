import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
 usernameError:any=false;
  // constructor(private HttpClient:HttpClient){

  // } this is against the convention to directly communicate with backend hence we take help of service
  constructor(){

  }
  //  ngOnInit(){
  //   this.subscribeToUserNameChanges();
  // }
regFormGroup=new FormGroup({
  email:new FormControl('',[Validators.required,Validators.email]),
  phone:new FormControl('',[Validators.required]),
  fullName:new FormControl('',[Validators.required]),
  password:new FormControl('',[Validators.required]),
  confirmPassword:new FormControl('',[Validators.required]),
 age:new FormControl('',[Validators.required]),
  familyMemberName:new FormControl('',[Validators.required]),
  familyMemberPh:new FormControl('',[Validators.required]),
  
})
getFormControl(name:string){
  return this.regFormGroup.get(name);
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
    console.log(this.regFormGroup.value)
    let value=this.regFormGroup.value;
    // this.databaseService.insertUser(value);
    // console.log(this.databaseService.selectUsers())
    this.regFormGroup.reset()
  }

  subscribeToUserNameChanges(){
    this.regFormGroup.get('username')?.valueChanges.subscribe
    ((value:any)=>{
      // let users=this.databaseService.selectUsers();
      // for(let user of users){
      //   if(value && user.username.trim()===value.trim()){
      //     this.usernameError=true;
      //     break;
      //   }else{
      //     this.usernameError=false;
      //   }
      // }
    })
  }
}
