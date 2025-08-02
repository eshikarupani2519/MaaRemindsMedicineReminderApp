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
import { AddAppointmentComponent } from './appointment/add-appointment/add-appointment.component';
import { AppointmentReminderComponent } from './appointment/appointment-reminder/appointment-reminder.component';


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



  ,{path:'medication-reminders',component:MedicineReminderComponent},
  
=======
  {path:'add-medicine',component:AddMedicineComponent},
  {path:'add-appointment',component:AddAppointmentComponent},
  {path:'appointment-reminder',component:AppointmentReminderComponent}
  

>>>>>>> 3c5b8a41e45e7fbb86c63251e51ae1ca4bb8545e
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
