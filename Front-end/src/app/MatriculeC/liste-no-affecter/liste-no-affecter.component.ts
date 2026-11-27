import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Matricule } from '../../models/matricule';
import { ServiceService } from '../../service/service.service';

@Component({
  selector: 'app-liste-no-affecter',
  templateUrl: './liste-no-affecter.component.html',
  styleUrl: './liste-no-affecter.component.css'
})
export class ListeNoAffecterComponent implements OnInit {
  Matricules: Matricule[] = [];
  filteredMatricules: Matricule[] = [];
  searchTerm: string = '';
  loading: boolean = true;
  errorMsg: string = '';
  idChauffeur!: number;

  constructor(
    private serviceService: ServiceService,
    private activatedRoute: ActivatedRoute,
    private route: Router
  ) {}

  ngOnInit(): void {
    // Récupère l'ID du chauffeur depuis l'URL, ex: /liste-no-affecter/5
    this.idChauffeur = this.activatedRoute.snapshot.params['idChauffeur'];
    console.log('🚗 ID Chauffeur récupéré:', this.idChauffeur);

    this.loadMatricules();
  }

  loadMatricules(): void {
    this.loading = true;
    this.serviceService.getAvailableMatricules().subscribe({
      next: (data) => {
        this.Matricules = data;
        this.filteredMatricules = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('❌ Erreur de chargement:', err);
        this.errorMsg = 'Erreur lors du chargement des Matricules';
        this.loading = false;
      }
    });
  }

  onSearch(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredMatricules = this.Matricules;
      return;
    }
    this.filteredMatricules = this.Matricules.filter(m =>
      m.matricule?.toLowerCase().includes(term) ||
      m.CodeSerie?.toLowerCase().includes(term)
    );
  }

  affecter(idMatricule: number): void {
    if (!this.idChauffeur) {
      console.error('❌ Aucun ID de chauffeur disponible');
      this.errorMsg = "Impossible d'affecter : chauffeur introuvable.";
      return;
    }

    this.serviceService.affecteMatriucleToChauffeur(idMatricule, this.idChauffeur).subscribe({
      next: () => {
        console.log(`✅ Matricule ${idMatricule} affecté au chauffeur ${this.idChauffeur}`);
        // Retire le matricule affecté de la liste affichée
        this.Matricules = this.Matricules.filter(m => m.idMatricule !== idMatricule);
        this.filteredMatricules = this.filteredMatricules.filter(m => m.idMatricule !== idMatricule);
        this.route.navigate(['/ListeCh'])
      },
      error: (err) => {
        console.error('❌ Erreur lors de l\'affectation:', err);
        this.errorMsg = "Erreur lors de l'affectation du matricule.";
      }
    });
  }
}