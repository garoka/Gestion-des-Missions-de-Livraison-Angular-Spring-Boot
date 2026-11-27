import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { FormControl, FormGroup, Validators } from '@angular/forms';

import { Matricule } from '../../models/matricule';
import { ServiceService } from '../../service/service.service';

@Component({
  selector: 'app-add-matricule',
  templateUrl: './add-matricule.component.html',
  styleUrl: './add-matricule.component.css'
})
export class AddMatriculeComponent {
  addMatriculeForm!: FormGroup;
  id!:number
  Matricule!:Matricule
  constructor(private ps:ServiceService,private route :Router, private activatedRoute: ActivatedRoute){}
 ngOnInit(): void {
    this.addMatriculeForm = new FormGroup({
      matricule: new FormControl('', Validators.required),
      CodeSerie: new FormControl('', Validators.required),
    });
    
    this.id = this.activatedRoute.snapshot.params['id'];

   if (this.id){
      //2 - appel au service pour recuperer le produit
      this.ps.getMatriculeById(this.id).subscribe({
        next: (data)=> {
          //2- recuperation du produit
          this.Matricule = data;
          //3- remplissage du formulaire
          this.addMatriculeForm.patchValue(this.Matricule);
        }
      })
    }
  }

 onSubmit() {
 if (this.id){
  this.ps.updateMatricule(this.addMatriculeForm.value,this.id).subscribe({
next: (data)=>{
  console.log("Matricule updated successfully", data),
  this.route.navigate(['/Liste'])
} ,
  error: (error)=>console.log("Error updating Matricule", error),
  complete: ()=>console.log("update Matricule operation completed")
  })
}

this.ps.addMatricule(this.addMatriculeForm.value).subscribe({
next: (data)=>{console.log("Matricule added successfully", data),
  this.route.navigate(['/ListeMAt'])
} ,
  error: (error)=>console.log("Error adding Matricule", error),
  complete: ()=>console.log("Add Matricule operation completed")
  })
  }




}
