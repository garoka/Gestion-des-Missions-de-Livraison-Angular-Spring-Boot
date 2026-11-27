import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Mission } from '../../models/mission';
import { Chauffeur } from '../../models/chauffeur';
import { ServiceService } from '../../service/service.service';

@Component({
  selector: 'app-add-mission',
  templateUrl: './add-mission.component.html',
  styleUrl: './add-mission.component.css'
})
export class AddMissionComponent implements OnInit  {
  addMissionForm!: FormGroup;
  id!: number;
  mission!: Mission;

  villesTunisiennes: string[] = [
    'Ariana',
    'Béja',
    'Ben Arous',
    'Bizerte',
    'Gabès',
    'Gafsa',
    'Jendouba',
    'Kairouan',
    'Kasserine',
    'Kébili',
    'Le Kef',
    'Mahdia',
    'La Manouba',
    'Médenine',
    'Monastir',
    'Nabeul',
    'Sfax',
    'Sidi Bouzid',
    'Siliana',
    'Sousse',
    'Tataouine',
    'Tozeur',
    'Tunis',
    'Zaghouan'
  ];
   // Tableaux pour les sélects
  plans: string[] = [
    'Plan A',
    'Plan B',
    'Plan C',
    'Plan Stratégique',
    'Plan Opérationnel',
    'Plan d\'urgence'
  ];
 
  products: string[] = [
    'Produit 1',
    'Produit 2',
    'Produit 3',
    'Produit 4',
    'Produit 5',
    'Service A',
    'Service B'
  ];
 
  types: string[] = [
    'Audit',
    'Formation',
    'Inspection',
    'Consultation',
    'Support',
    'Maintenance',
    'Installation'
  ];
 

  constructor(
    private ps: ServiceService,
    private route: Router,
    private activatedRoute: ActivatedRoute
  ) {}
dateValidator(control: AbstractControl): ValidationErrors | null {
  const dateDebut = control.get('dateDebutMission')?.value;
  const dateFin = control.get('dateFinMission')?.value;

  if (!dateDebut || !dateFin) {
    return null;
  }

  if (new Date(dateFin) <= new Date(dateDebut)) {
    return { dateInvalide: true };
  }

  return null;
}
  ngOnInit(): void {
 this.addMissionForm = new FormGroup(
  {
    nomMission: new FormControl('', Validators.required),
    descriptionMission: new FormControl('', Validators.required),
    dateDebutMission: new FormControl('', Validators.required),
    dateFinMission: new FormControl('', Validators.required),
    EtatMission: new FormControl(false, Validators.required),
    destination: new FormControl('', Validators.required),
    Plan: new FormControl('', Validators.required),
    product: new FormControl('', Validators.required),
    type: new FormControl('', Validators.required),
  },
  { validators: this.dateValidator }
);

    this.id = this.activatedRoute.snapshot.params['id'];

    if (this.id) {
      this.ps.getmissionById(this.id).subscribe({
        next: (data) => {
          this.mission = data;
          this.addMissionForm.patchValue(this.mission);
        },
      });
    }
  }

  onSubmit() {
     if (this.addMissionForm.invalid) {
    this.addMissionForm.markAllAsTouched();

    console.log('❌ Formulaire invalide');
    return;
  }
    if (this.id) {
      this.ps.updatemission(this.addMissionForm.value, this.id).subscribe({
        next: (data) => {
          console.log('Mission updated successfully', data);
          this.route.navigate(['/ListeM']);
        },
        error: (error) => console.log('Error updating Mission', error),
        complete: () => console.log('update Mission operation completed'),
      });
    } else {
      this.ps.addmission(this.addMissionForm.value).subscribe({
        next: (data) => {
          console.log('Mission added successfully', data);
          this.route.navigate(['/ListeM']);
        },
        error: (error) => console.log('Error adding Mission', error),
        complete: () => console.log('Add Mission operation completed'),
      });
    }
  }
}
