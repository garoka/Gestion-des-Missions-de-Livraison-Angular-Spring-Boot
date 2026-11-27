import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { FormControl, FormGroup, Validators } from '@angular/forms';

import { Chauffeur } from '../../models/chauffeur';
import { ServiceService } from '../../service/service.service';
import { lettersOnlyValidator, exactDigitsValidator, cinUniqueValidator } from '../../Validator/custom-validators';
@Component({
  selector: 'app-add-chauffeur',
  templateUrl: './add-chauffeur.component.html',
  styleUrl: './add-chauffeur.component.css'
})
export class AddChauffeurComponent {
  addChauffeurForm!: FormGroup;
    id!:number
    Chauffeur!:Chauffeur
    constructor(private ps:ServiceService,private route :Router, private activatedRoute: ActivatedRoute){}
   ngOnInit(): void {
      this.addChauffeurForm = new FormGroup({
      nomChauffeur: new FormControl('', [Validators.required, lettersOnlyValidator()]),
      prenomChauffeur: new FormControl('', [Validators.required, lettersOnlyValidator()]),
      Cin: new FormControl(
        '',
        [Validators.required, exactDigitsValidator(8)],
        [cinUniqueValidator((cin) => this.ps.checkCinExists(cin), this.id)]
      ),
     NumeroTelephone: new FormControl('', [Validators.required, exactDigitsValidator(8)]),
      });
      
      this.id = this.activatedRoute.snapshot.params['id'];
  
     if (this.id){
        this.ps.getChauffeurById(this.id).subscribe({
          next: (data)=> {
            this.Chauffeur = data;
            this.addChauffeurForm.patchValue(this.Chauffeur);
          }
        })
      }
    }
  
   onSubmit() {
   if (this.id){
    this.ps.updateChauffeur(this.addChauffeurForm.value,this.id).subscribe({
  next: (data)=>{
    console.log("Chauffeur updated successfully", data),
    this.route.navigate(['/Liste'])
  } ,
    error: (error)=>console.log("Error updating Chauffeur", error),
    complete: ()=>console.log("update Chauffeur operation completed")
    })
  }
  
  this.ps.addChauffeur(this.addChauffeurForm.value).subscribe({
  next: (data)=>{console.log("Chauffeur added successfully", data),
    this.route.navigate(['/ListeCh'])
  } ,
    error: (error)=>console.log("Error adding Chauffeur", error),
    complete: ()=>console.log("Add Chauffeur operation completed")
    })
    }
  
  
  

}
