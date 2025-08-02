// import { NgModule } from '@angular/core';
// import { BrowserModule } from '@angular/platform-browser';
// import { HttpClientModule } from '@angular/common/http';
// import { AppRoutingModule } from './app-routing.module';
// import { AppComponent } from './app.component';
// import { AuthModule } from './auth/auth.module';
// import { FormsModule } from '@angular/forms';
// @NgModule({
//   declarations: [
//     AppComponent
//   ],
//   imports: [
//     BrowserModule,
//     // AppRoutingModule,
//     AuthModule
//   ],
//   providers: [],
//   bootstrap: [AppComponent]
// })
// export class AppModule { }
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms'; // ✅ Added ReactiveFormsModule
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AuthModule } from './auth/auth.module';
import { PublicModule } from './public/public.module';
import { MedicineModule } from './medicine/medicine.module';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    AuthModule,
    HttpClientModule,       // ✅ Required for API calls
    ReactiveFormsModule,    // ✅ Required for FormGroup, FormControl
    FormsModule    ,
    MedicineModule   ,
    PublicModule,
    ReactiveFormsModule      // ✅ If using ngModel anywhere
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
