import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddMedicineComponent } from './add-medicine/add-medicine.component';
import { MedicineReminderComponent } from './medicine-reminder/medicine-reminder.component';



@NgModule({
  declarations: [
    AddMedicineComponent,
    MedicineReminderComponent
  ],
  imports: [
    CommonModule
  ]
})
export class MedicineModule { }
