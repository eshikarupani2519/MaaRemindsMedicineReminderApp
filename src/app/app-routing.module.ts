import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { ProfileComponent } from './auth/profile/profile.component';

import { ForgotPWComponent } from './auth/forgot-pw/forgot-pw.component';
import { HomeComponent } from './public/home/home.component';
import { DashboardComponent } from './public/dashboard/dashboard.component';


const routes: Routes = [
  {path:'',component:HomeComponent},
  {path:'login',component:LoginComponent},
  {path:'register',component:RegisterComponent},
<<<<<<< HEAD
  {path:'profile',component:ProfileComponent}
,{path:'forgotPW',component:ForgotPWComponent},
{path:'dashboard',component:DashboardComponent}

=======
  {path:'profile',component:ProfileComponent},
  {path:'forgotPW',component:ForgotPWComponent}
>>>>>>> c8f3317c2a8963c23a078a1d0c79006beaee6a25
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
