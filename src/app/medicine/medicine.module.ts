import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddMedicineComponent } from './add-medicine/add-medicine.component';
<<<<<<< HEAD
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
=======
import { MedicineReminderComponent } from './medicine-reminder/medicine-reminder.component';
>>>>>>> 5cb6b68e2b96102d860625ed3d8b8e2861923231



@NgModule({
  declarations: [
    AddMedicineComponent,
    MedicineReminderComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class MedicineModule { }
