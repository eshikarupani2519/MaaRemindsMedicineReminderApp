import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddMedicineComponent } from './add-medicine/add-medicine.component';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { MedicineReminderComponent } from './medicine-reminder/medicine-reminder.component';
<<<<<<< HEAD
import { MedicineInfoComponent } from './medicine-info/medicine-info.component';
=======
import { MissedDosageComponent } from './missed-dosage/missed-dosage.component';
import { MedicineHistoryComponent } from './medicine-history/medicine-history.component';
import { MedicineStockComponent} from './medicine-stock/medicine-stock.component';
>>>>>>> dbd2e57b23a5397a84f8ddada8ae8bf0c3b22dac





@NgModule({
  declarations: [
    AddMedicineComponent,
    MedicineReminderComponent,
<<<<<<< HEAD
    MedicineInfoComponent
=======
    MissedDosageComponent,
    MedicineHistoryComponent,
    MedicineStockComponent
>>>>>>> dbd2e57b23a5397a84f8ddada8ae8bf0c3b22dac
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class MedicineModule { }
