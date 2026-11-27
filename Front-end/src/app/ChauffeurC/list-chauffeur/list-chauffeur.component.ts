import { Component } from '@angular/core';
import { Chauffeur } from '../../models/chauffeur';
import { ServiceService } from '../../service/service.service';
@Component({
  selector: 'app-list-chauffeur',
  templateUrl: './list-chauffeur.component.html',
  styleUrl: './list-chauffeur.component.css'
})
export class ListChauffeurComponent {
   Chauffeurs: Chauffeur[] = [];
    filteredChauffeurs: Chauffeur[] = [];
    searchTerm: string = '';
    loading: boolean = true;
    errorMsg: string = '';
  
    constructor(private serviceService: ServiceService) { }
  
    ngOnInit(): void {
      console.log('🚀 Composant initialisé');
      this.loadChauffeurs();
    }
    ngAfterViewInit(): void {
    console.log('✅ ngAfterViewInit - Vue complètement initialisée');
    console.log('📊 Nombre de Chauffeurs affichées:', this.filteredChauffeurs.length);
    
    // Vérifier si les boutons existent dans le DOM
    setTimeout(() => {
      const buttons = document.querySelectorAll('.btn-ghost.danger');
      console.log('🔘 Nombre de boutons "Supprimer" trouvés:', buttons.length);
      buttons.forEach((btn, index) => {
        console.log(`🔘 Bouton ${index + 1}:`, btn);
      });
    }, 100); // Petit délai pour s'assurer que le DOM est complètement rendu
  }
  
    loadChauffeurs(): void {
      console.log('📥 Chargement des Chauffeurs...');
      this.loading = true;
      this.serviceService.getAllChauffeurs().subscribe({
        next: (data) => {
          console.log('✅ Chauffeurs chargées:', data);
          this.Chauffeurs = data;
          this.filteredChauffeurs = data;
          this.loading = false;
        },
        error: (err) => {
          console.error('❌ Erreur de chargement:', err);
          this.errorMsg = 'Erreur lors du chargement des Chauffeurs';
          this.loading = false;
        }
      });
    }
  
    // Méthode pour gérer le clic sur le bouton supprimer
    handleDeleteClick(id: number): void {
      console.log('🖱️ Clic sur Supprimer - ID:', id);
      console.log('🔍 Type de ID:', typeof id);
      this.deleteChauffeur(id);
    }
  
    deleteChauffeur(id: number): void {
      console.log('🗑️ Tentative de suppression - ID:', id);
      
      // Vérification que l'ID est valide
      if (!id) {
        console.error('❌ ID invalide:', id);
        this.errorMsg = 'ID de Chauffeur invalide';
        return;
      }
  
      if (!confirm(`Supprimer la Chauffeur ${id} ?`)) {
        console.log('❌ Suppression annulée par l\'utilisateur');
        return;
      }
  
      console.log('📤 Envoi de la requête DELETE...');
      this.serviceService.deleteChauffeur(id).subscribe({
        next: () => {
          console.log('✅ Suppression réussie pour l\'ID:', id);
          this.Chauffeurs = this.Chauffeurs.filter(m => m.idChauffeur !== id);
          this.filteredChauffeurs = this.filteredChauffeurs.filter(m => m.idChauffeur !== id);
          console.log('📊 Chauffeurs restantes:', this.Chauffeurs.length);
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
      if (!term) {
        this.filteredChauffeurs = this.Chauffeurs;
        return;
      }
      this.filteredChauffeurs = this.Chauffeurs.filter(m =>
        m.nomChauffeur?.toLowerCase().includes(term) ||
        m.prenomChauffeur?.toLowerCase().includes(term) ||
        m.Cin?.toLowerCase().includes(term)
      );
      console.log('📊 Résultats de recherche:', this.filteredChauffeurs.length);
    }

}
