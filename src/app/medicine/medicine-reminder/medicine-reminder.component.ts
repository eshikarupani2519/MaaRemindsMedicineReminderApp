import { Component } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-medicine-reminder',
  templateUrl: './medicine-reminder.component.html',
  styleUrls: ['./medicine-reminder.component.css']
})
export class MedicineReminderComponent {
  constructor(private router:Router){
    
  }
  meds = [
    { name: 'Aspirin - 500 mg', time: 'Reminder on at 9:00 AM' },
    { name: 'Metformin - 500 mg', time: 'Reminder on at 2:00 PM' },
    { name: 'Ibuprofen - 200 mg', time: 'Reminder on at 8:00 PM' }
  ];

  addPill(){
    this.router.navigate(['add-medicine'])
  }
  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }

}
