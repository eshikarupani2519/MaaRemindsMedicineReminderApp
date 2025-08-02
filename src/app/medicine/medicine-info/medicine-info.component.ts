import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-medicine-info',
  templateUrl: './medicine-info.component.html',
  styleUrls: ['./medicine-info.component.css']
})
export class MedicineInfoComponent {
constructor(private activatedRoute:ActivatedRoute){}
id=this.activatedRoute.snapshot.paramMap.get('id');
medicine={id:this.id,name: 'Aspirin - 500 mg', time: '9:00 AM', startDate:'08/03/2025',endDate:'09/03/2025',frequency:'daily',beforeOrAfterMeal:'before',quantityYouHave:30,description:'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Delectus, dicta quia quibusdam omnis aperiam natus doloribus ipsam hic autem enim?'}

editMedicine(id:any){

}
deleteMedicine(id:any){

}
}
