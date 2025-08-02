// import { Component } from '@angular/core';
// import { FormControl, FormGroup, Validators } from '@angular/forms';
// import { PillsService } from '../pills.service';
// import { Router } from '@angular/router';

// @Component({
//   selector: 'app-add-medicine',
//   templateUrl: './add-medicine.component.html',
//   styleUrls: ['./add-medicine.component.css']
// })
// export class AddMedicineComponent {
//   constructor(private pillService:PillsService,private router:Router){}
//   addPill=new FormGroup({
//     name:new FormControl("",[Validators.required]),
//     startDate:new FormControl('',[Validators.required]),
//     endDate:new FormControl('',[Validators.required]),
//     frequency:new FormControl('',[Validators.required]),
//     timing:new FormControl('',[Validators.required]),
//     beforeOrAfterMeal:new FormControl('',[Validators.required]),
//     quantityYouHave:new FormControl('',[Validators.required]),
//     description:new FormControl('')
//   })
// getFormControl(name:string){
//   return this.addPill.get(name);
// }
// isFormControlError(name:string){
//   return this.getFormControl(name)?.errors?.['required'] && this.getFormControl(name)?.dirty
// }
// checkPassword()
// {
//   return this.getFormControl('password')?.value != this.getFormControl('confirmPassword')?.value
//   && this.getFormControl('password')?.dirty && this.getFormControl('confirmPassword')?.dirty &&
//   this.getFormControl('password')?.touched && this.getFormControl('confirmPassword')?.touched
// }
// //  submitData(){
// //     console.log(this.addPill.value)
// //     let value=this.addPill.value;
// //     // this.databaseService.insertUser(value);
// //     // console.log(this.databaseService.selectUsers())
// //     this.addPill.reset()
// //   }
//  onSubmit() {
//     if (this.addPill.valid) {
//       this.pillService.addPill(this.addPill.value).subscribe(
//         (response) => {
//           console.log('Pill added successfully', response);
//           this.router.navigate(['/medicine-reminders']); 
//         },
//         (error) => {
//           console.error('Error adding pill', error);
//         }
//       );
//     }
//   }
// }


import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { PillsService } from '../pills.service';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

// Define an interface for the form value to ensure type safety
interface AddPillFormValue {
  name: string | null;
  startDate: string | null;
  endDate: string | null;
  frequency: string | null;
  timing: string | null;
  beforeOrAfterMeal: string | null;
  quantityYouHave: string | null;
  description: string | null;
}

@Component({
  selector: 'app-add-medicine',
  templateUrl: './add-medicine.component.html',
  styleUrls: ['./add-medicine.component.css']
})
export class AddMedicineComponent {
  // Use a constructor with private properties for dependency injection
  constructor(private pillService: PillsService, private router: Router) {}

  // Explicitly type the FormGroup to ensure type safety for the form values
  addPill = new FormGroup({
    pillName: new FormControl<string | null>('', [Validators.required]),
    startDate: new FormControl<string | null>('', [Validators.required]),
    endDate: new FormControl<string | null>('', [Validators.required]),
    frequency: new FormControl<string | null>('', [Validators.required]),
    timing: new FormControl<string | null>('', [Validators.required]),
    beforeAfterMeal: new FormControl<string | null>('', [Validators.required]),
    quantityYouHave: new FormControl<string | null>('', [Validators.required]),
    description: new FormControl<string | null>('')
  });

  getFormControl(name: string): FormControl | null {
    // Return a FormControl or null, as the get method can return null
    return this.addPill.get(name) as FormControl;
  }

  isFormControlError(name: string): boolean {
    const control = this.getFormControl(name);
    return !!(control?.errors?.['required'] && control?.dirty);
  }

  // The original checkPassword method is present, but the form doesn't have password fields.
  // It's likely a leftover from a previous form. You can remove it or keep it for future use.
  checkPassword(): boolean {
    const passwordControl = this.getFormControl('password');
    const confirmPasswordControl = this.getFormControl('confirmPassword');
    
    return !!(passwordControl?.value !== confirmPasswordControl?.value &&
              passwordControl?.dirty && confirmPasswordControl?.dirty &&
              passwordControl?.touched && confirmPasswordControl?.touched);
  }

  onSubmit(): void {
    if (this.addPill.valid) {
      // Ensure the value passed to the service matches the expected type
      this.pillService.addPill(this.addPill.value as AddPillFormValue).subscribe(
        (response) => {
          console.log('Pill added successfully', response);
          this.router.navigate(['/medicine-reminder']); 
        },
        (error) => {
          console.error('Error adding pill', error);
        }
      );
    }
  }
}
