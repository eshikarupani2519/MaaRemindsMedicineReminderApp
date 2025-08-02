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
    {id:1, name: 'Aspirin - 500 mg', time: '9:00 AM', startDate:'08/03/2025',endDate:'09/03/2025',frequency:'daily',beforeOrAfterMeal:'before',quantityYouHave:30,description:'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Delectus, dicta quia quibusdam omnis aperiam natus doloribus ipsam hic autem enim?'},
    {id:2, name: 'Metformin - 500 mg', time: '2:00 PM',  startDate:'08/03/2025',endDate:'09/03/2025',frequency:'daily',beforeOrAfterMeal:'before',quantityYouHave:30,description:'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Delectus, dicta quia quibusdam omnis aperiam natus doloribus ipsam hic autem enim?'},
    {id:3, name: 'Ibuprofen - 200 mg', time: '8:00 PM' , startDate:'08/03/2025',endDate:'09/03/2025',frequency:'daily',beforeOrAfterMeal:'before',quantityYouHave:30,description:'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Delectus, dicta quia quibusdam omnis aperiam natus doloribus ipsam hic autem enim?'}
  ];

  addPill(){
    this.router.navigate(['add-medicine'])
  }
<<<<<<< HEAD
  goToDashboard() {
    this.router.navigate(['/dashboard']);
=======
  goToMedicineInfo(medId:any){
    this.router.navigate(['medicine-info',medId]);
>>>>>>> e4b6b87e8b8ea9e26c628b545e7eaa8d210e0e4b
  }

}
