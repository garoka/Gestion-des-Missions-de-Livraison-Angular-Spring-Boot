import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Mission } from '../../models/mission';
import { ServiceService } from '../../service/service.service';

@Component({
  selector: 'app-historique',
  templateUrl: './historique.component.html',
  styleUrl: './historique.component.css'
})
export class HistoriqueComponent implements OnInit {
  missions: Mission[] = [];
  filteredMissions: Mission[] = [];
  loading: boolean = true;
  errorMsg: string = '';
  chauffeurId: number | null = null;
  searchTerm: string = '';

  constructor(
    private serviceService: ServiceService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    console.log('🚀 Composant Historique initialisé');
    // Récupérer l'ID du chauffeur depuis les paramètres de la route
    this.route.paramMap.subscribe(params => {
      const id = params.get('idChauffeur');
      if (id) {
        this.chauffeurId = +id;
        console.log('📋 ID du chauffeur:', this.chauffeurId);
        this.loadMissionHistory();
      } else {
        console.error('❌ Aucun ID de chauffeur trouvé');
        this.errorMsg = 'ID de chauffeur manquant';
        this.loading = false;
      }
    });
  }

  loadMissionHistory(): void {
    console.log('📥 Chargement de l\'historique des missions...');
    this.loading = true;
    this.errorMsg = '';

    if (!this.chauffeurId) {
      this.errorMsg = 'ID de chauffeur invalide';
      this.loading = false;
      return;
    }

    this.serviceService.Historique(this.chauffeurId).subscribe({
      next: (data) => {
        console.log('✅ Missions chargées:', data);
        this.missions = data;
        this.filteredMissions = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('❌ Erreur de chargement:', err);
        this.errorMsg = `Erreur lors du chargement de l'historique: ${err.status} - ${err.message}`;
        this.loading = false;
      }
    });
  }

  onSearch(): void {
    console.log('🔍 Recherche:', this.searchTerm);
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredMissions = this.missions;
      return;
    }
    this.filteredMissions = this.missions.filter(m =>
      m.nomMission?.toLowerCase().includes(term) ||
      m.destination?.toLowerCase().includes(term) ||
      m.type?.toLowerCase().includes(term)
    );
    console.log('📊 Résultats de recherche:', this.filteredMissions.length);
  }

  goBack(): void {
    console.log('🔙 Retour à la liste des chauffeurs');
    this.router.navigate(['/ListeCh']);
  }
}
