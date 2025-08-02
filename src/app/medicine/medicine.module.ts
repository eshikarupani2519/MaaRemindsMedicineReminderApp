import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddMedicineComponent } from './add-medicine/add-medicine.component';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { MedicineReminderComponent } from './medicine-reminder/medicine-reminder.component';
import { MedicineInfoComponent } from './medicine-info/medicine-info.component';





@NgModule({
  declarations: [
    AddMedicineComponent,
    MedicineReminderComponent,
    MedicineInfoComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class MedicineModule { }
