import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-appointment-reminder',
  templateUrl: './appointment-reminder.component.html',
  styleUrls: ['./appointment-reminder.component.css']
})
export class AppointmentReminderComponent {
  constructor(private router:Router){
      
    }
    appointments = [
      { clinicName: 'ABC',date:'19/10/25', time: '9:00 AM' },
      { clinicName: 'ABC',date:'19/10/25', time: '9:00 AM'  },
      { clinicName: 'ABC',date:'19/10/25', time: '9:00 AM' }
    ];
  
    addAppointment(){
      this.router.navigate(['add-appointment'])
    }

    goToDashboard() {
    this.router.navigate(['dashboard']);
  }

}
