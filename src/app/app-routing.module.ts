import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { ProfileComponent } from './auth/profile/profile.component';
import { ForgotPWComponent } from './auth/forgot-pw/forgot-pw.component';
import { HomeComponent } from './public/home/home.component';
import { DashboardComponent } from './public/dashboard/dashboard.component';
import { MedicineReminderComponent } from './medicine/medicine-reminder/medicine-reminder.component';
import { AddMedicineComponent } from './medicine/add-medicine/add-medicine.component';
<<<<<<< HEAD
import { MedicineInfoComponent } from './medicine/medicine-info/medicine-info.component';
=======
import { AddAppointmentComponent } from './appointment/add-appointment/add-appointment.component';
import { AppointmentReminderComponent } from './appointment/appointment-reminder/appointment-reminder.component';
import { AppointmentHistoryComponent } from './appointment/appointment-history/appointment-history.component';
import { MedicineHistoryComponent } from './medicine/medicine-history/medicine-history.component';
import { MedicineStockComponent } from './medicine/medicine-stock/medicine-stock.component';
import { MissedDosageComponent } from './medicine/missed-dosage/missed-dosage.component';
>>>>>>> dbd2e57b23a5397a84f8ddada8ae8bf0c3b22dac


const routes: Routes = [

  {path:'',component:HomeComponent},
  {path:'login',component:LoginComponent},
  {path:'register',component:RegisterComponent},

{path:'profile',component:ProfileComponent},
  {path:'forgotPW',component:ForgotPWComponent},
  {path:'dashboard',component:DashboardComponent},
  {path:'medicine-reminder',component:MedicineReminderComponent},
<<<<<<< HEAD

  {path:'add-medicine',component:AddMedicineComponent}






  ,{path:'medicine-info/:id',component:MedicineInfoComponent}
=======
  {path:'add-medicine',component:AddMedicineComponent},
  {path:'add-appointment',component:AddAppointmentComponent},
  {path:'appointment-reminder',component:AppointmentReminderComponent},
  {path:'appointment-history',component:AppointmentHistoryComponent},
  {path:'medicine-history',component:MedicineHistoryComponent},
  {path:'medicine-stock',component:MedicineStockComponent},
  {path:'missed-dosage',component:MissedDosageComponent}

>>>>>>> dbd2e57b23a5397a84f8ddada8ae8bf0c3b22dac
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
