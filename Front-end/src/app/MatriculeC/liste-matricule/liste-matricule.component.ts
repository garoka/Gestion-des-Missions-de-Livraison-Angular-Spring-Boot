import { Component } from '@angular/core';
import { Matricule } from '../../models/matricule';
import { ServiceService } from '../../service/service.service';

@Component({
  selector: 'app-liste-matricule',
  templateUrl: './liste-matricule.component.html',
  styleUrl: './liste-matricule.component.css'
})
export class ListeMatriculeComponent {
   Matricules: Matricule[] = [];
    filteredMatricules: Matricule[] = [];
    searchTerm: string = '';
    loading: boolean = true;
    errorMsg: string = '';
  
    constructor(private serviceService: ServiceService) { }
  
    ngOnInit(): void {
      console.log('🚀 Composant initialisé');
      this.loadMatricules();
    }
    ngAfterViewInit(): void {
    console.log('✅ ngAfterViewInit - Vue complètement initialisée');
    console.log('📊 Nombre de Matricules affichées:', this.filteredMatricules.length);
    
    // Vérifier si les boutons existent dans le DOM
    setTimeout(() => {
      const buttons = document.querySelectorAll('.btn-ghost.danger');
      console.log('🔘 Nombre de boutons "Supprimer" trouvés:', buttons.length);
      buttons.forEach((btn, index) => {
        console.log(`🔘 Bouton ${index + 1}:`, btn);
      });
    }, 100); // Petit délai pour s'assurer que le DOM est complètement rendu
  }
  
    loadMatricules(): void {
      console.log('📥 Chargement des Matricules...');
      this.loading = true;
      this.serviceService.getAllMatricules().subscribe({
        next: (data) => {
          console.log('✅ Matricules chargées:', data);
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
  
    // Méthode pour gérer le clic sur le bouton supprimer
    handleDeleteClick(id: number): void {
      console.log('🖱️ Clic sur Supprimer - ID:', id);
      console.log('🔍 Type de ID:', typeof id);
      this.deleteMatricule(id);
    }
  
    deleteMatricule(id: number): void {
      console.log('🗑️ Tentative de suppression - ID:', id);
      
      // Vérification que l'ID est valide
      if (!id) {
        console.error('❌ ID invalide:', id);
        this.errorMsg = 'ID de Matricule invalide';
        return;
      }
  
      if (!confirm(`Supprimer la Matricule ${id} ?`)) {
        console.log('❌ Suppression annulée par l\'utilisateur');
        return;
      }
      
  
      console.log('📤 Envoi de la requête DELETE...');
      this.serviceService.deleteMatricule(id).subscribe({
        next: () => {
          console.log('✅ Suppression réussie pour l\'ID:', id);
          this.Matricules = this.Matricules.filter(m => m.idMatricule !== id);
          this.filteredMatricules = this.filteredMatricules.filter(m => m.idMatricule !== id);
          console.log('📊 Matricules restantes:', this.Matricules.length);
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
        this.filteredMatricules = this.Matricules;
        return;
      }
      this.filteredMatricules = this.Matricules.filter(m =>
        m.matricule?.toLowerCase().includes(term) ||
        m.CodeSerie?.toLowerCase().includes(term) ||
        m.chauffeur?.nomChauffeur?.toLowerCase().includes(term)
      );
      console.log('📊 Résultats de recherche:', this.filteredMatricules.length);
    }



}
