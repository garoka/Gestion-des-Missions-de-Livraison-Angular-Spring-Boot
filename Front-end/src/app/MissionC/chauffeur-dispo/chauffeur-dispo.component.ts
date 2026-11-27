import { Component, OnInit } from '@angular/core';
import { Chauffeur } from '../../models/chauffeur';
import { ServiceService } from '../../service/service.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-chauffeur-dispo',
  templateUrl: './chauffeur-dispo.component.html',
  styleUrl: './chauffeur-dispo.component.css'
})
export class ChauffeurDispoComponent implements OnInit {
    chauffeurs: Chauffeur[] = [];
  filteredChauffeurs: Chauffeur[] = [];
  searchTerm: string = '';
  loading: boolean = true;
  errorMsg: string = '';
  idMission!: number;

  constructor(
    private serviceService: ServiceService,
    private activatedRoute: ActivatedRoute,
    private route: Router
  ) {}

  ngOnInit(): void {
    // Récupère l'ID de la mission depuis l'URL, ex: /chauffeur-dispo/12
    this.idMission = this.activatedRoute.snapshot.params['idMission'];
    console.log('🚚 ID Mission récupéré:', this.idMission);

    this.loadChauffeurs();
  }

  loadChauffeurs(): void {
    this.loading = true;
    this.serviceService.getAvailableChauffeurs().subscribe({
      next: (data) => {
        this.chauffeurs = data;
        this.filteredChauffeurs = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('❌ Erreur de chargement:', err);
        this.errorMsg = 'Erreur lors du chargement des chauffeurs';
        this.loading = false;
      }
    });
  }

  onSearch(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredChauffeurs = this.chauffeurs;
      return;
    }
    this.filteredChauffeurs = this.chauffeurs.filter(c =>
      c.nomChauffeur?.toLowerCase().includes(term) ||
      c.prenomChauffeur?.toLowerCase().includes(term) ||
      c.Cin?.toLowerCase().includes(term) ||
      c.NumeroTelephone?.toLowerCase().includes(term)
    );
  }

  affecter(idChauffeur: number): void {
    if (!this.idMission) {
      console.error('❌ Aucun ID de mission disponible');
      this.errorMsg = "Impossible d'affecter : mission introuvable.";
      return;
    }

    this.serviceService.affecterMissionAChauffeur(this.idMission, idChauffeur).subscribe({
      next: () => {
        console.log(`✅ Mission ${this.idMission} affectée au chauffeur ${idChauffeur}`);
        // Retire le chauffeur affecté de la liste affichée
        this.chauffeurs = this.chauffeurs.filter(c => c.idChauffeur !== idChauffeur);
        this.filteredChauffeurs = this.filteredChauffeurs.filter(c => c.idChauffeur !== idChauffeur);
        this.route.navigate(['/ListeM']);
      },
      error: (err) => {
        console.error('❌ Erreur lors de l\'affectation:', err);
        this.errorMsg = "Erreur lors de l'affectation de la mission.";
      }
    });
  }
}