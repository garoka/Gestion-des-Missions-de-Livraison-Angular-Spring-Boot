import { Component, OnInit  ,AfterViewInit } from '@angular/core';
import { Mission } from '../../models/mission';
import { ServiceService } from '../../service/service.service';
@Component({
  selector: 'app-list-mission',
  templateUrl: './list-mission.component.html',
  styleUrl: './list-mission.component.css'
})
export class ListMissionComponent {
 missions: Mission[] = [];
  filteredMissions: Mission[] = [];
  searchTerm: string = '';
  loading: boolean = true;
  errorMsg: string = '';
  validatingMissionId: number | null = null;
  successMsg: string = '';
  filterOngoing: boolean = false;

  constructor(private serviceService: ServiceService) { }

  ngOnInit(): void {
    console.log('🚀 Composant initialisé');
    this.loadMissions();
  }
  ngAfterViewInit(): void {
  console.log('✅ ngAfterViewInit - Vue complètement initialisée');
  console.log('📊 Nombre de missions affichées:', this.filteredMissions.length);
  
  // Vérifier si les boutons existent dans le DOM
  setTimeout(() => {
    const buttons = document.querySelectorAll('.btn-ghost.danger');
    console.log('🔘 Nombre de boutons "Supprimer" trouvés:', buttons.length);
    buttons.forEach((btn, index) => {
      console.log(`🔘 Bouton ${index + 1}:`, btn);
    });
  }, 100); // Petit délai pour s'assurer que le DOM est complètement rendu
}

  loadMissions(): void {
    console.log('📥 Chargement des missions...');
    this.loading = true;
    this.serviceService.getAllmission().subscribe({
      next: (data) => {
        console.log('✅ Missions chargées:', data);
        this.missions = data;
        this.filteredMissions = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('❌ Erreur de chargement:', err);
        this.errorMsg = 'Erreur lors du chargement des missions';
        this.loading = false;
      }
    });
  }

  // Méthode pour gérer le clic sur le bouton supprimer
  handleDeleteClick(id: number): void {
    console.log('🖱️ Clic sur Supprimer - ID:', id);
    console.log('🔍 Type de ID:', typeof id);
    this.deleteMission(id);
  }
 valide(id: number): void {
  console.log('✅ Validation de la mission - ID:', id);

  if (!id) {
    console.error('❌ ID invalide:', id);
    this.errorMsg = 'ID de mission invalide';
    return;
  }

  // Confirmation avant validation
  if (!confirm('Êtes-vous sûr de vouloir valider cette mission ?')) {
    console.log('❌ Validation annulée par l\'utilisateur');
    return;
  }

  // Désactiver le bouton pendant l'envoi
  this.validatingMissionId = id;
  this.errorMsg = '';
  this.successMsg = '';

  this.serviceService.Termin(id).subscribe({
    next: () => {
      console.log('✅ Mission validée avec succès - ID:', id);
      this.successMsg = 'Mission validée avec succès !';
      this.validatingMissionId = null;

      // Mettre à jour la liste après validation
      setTimeout(() => {
        this.loadMissions();
        this.successMsg = '';
      }, 2000);
    },
    error: (err) => {
      console.error('❌ Erreur lors de la validation:', err);
      console.error('🔍 Détails:', err);

      this.validatingMissionId = null;
      this.errorMsg = `Erreur lors de la validation : ${err.status} - ${err.message}`;
    }
  });
}

  deleteMission(id: number): void {
    console.log('🗑️ Tentative de suppression - ID:', id);
    
    // Vérification que l'ID est valide
    if (!id) {
      console.error('❌ ID invalide:', id);
      this.errorMsg = 'ID de mission invalide';
      return;
    }

    if (!confirm(`Supprimer la mission ${id} ?`)) {
      console.log('❌ Suppression annulée par l\'utilisateur');
      return;
    }

    console.log('📤 Envoi de la requête DELETE...');
    this.serviceService.deletemission(id).subscribe({
      next: () => {
        console.log('✅ Suppression réussie pour l\'ID:', id);
        this.missions = this.missions.filter(m => m.idMission !== id);
        this.filteredMissions = this.filteredMissions.filter(m => m.idMission !== id);
        console.log('📊 Missions restantes:', this.missions.length);
        // Rafraîchir la recherche si nécessaire
        this.onSearch();
      },
      error: (err) => {
        console.error('❌ Erreur lors de la suppression:', err);
        console.error('🔍 Détails de l\'erreur:', {
          status: err.status,
          statusText: err.statusText,
          message: err.message,
          error: err.error
        });
        this.errorMsg = `Erreur lors de la suppression: ${err.status} - ${err.message}`;
      }
    });
  }

  onSearch(): void {
    console.log('🔍 Recherche:', this.searchTerm);
    const term = this.searchTerm.toLowerCase().trim();
    
    let filtered = this.missions;
    
    // Appliquer le filtre d'état (En cours seulement)
    if (this.filterOngoing) {
      console.log('🔄 Filtrage: Affichage des missions "En cours" uniquement');
      filtered = filtered.filter(m => !m.EtatMission);
    }
    
    // Appliquer la recherche par terme
    if (!term) {
      this.filteredMissions = filtered;
      return;
    }
    
    this.filteredMissions = filtered.filter(m =>
      m.nomMission?.toLowerCase().includes(term) ||
      m.destination?.toLowerCase().includes(term) ||
      m.type?.toLowerCase().includes(term)
    );
    console.log('📊 Résultats de recherche:', this.filteredMissions.length);
  }

  toggleFilterOngoing(): void {
    console.log('🔄 Basculement du filtre "En cours"');
    this.filterOngoing = !this.filterOngoing;
    console.log('📋 Filtre activé:', this.filterOngoing);
    this.onSearch();
  }
}
