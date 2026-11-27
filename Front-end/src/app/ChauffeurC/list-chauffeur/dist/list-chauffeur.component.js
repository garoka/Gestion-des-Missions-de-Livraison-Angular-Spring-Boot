"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ListChauffeurComponent = void 0;
var core_1 = require("@angular/core");
var ListChauffeurComponent = /** @class */ (function () {
    function ListChauffeurComponent(serviceService) {
        this.serviceService = serviceService;
        this.Chauffeurs = [];
        this.filteredChauffeurs = [];
        this.searchTerm = '';
        this.loading = true;
        this.errorMsg = '';
    }
    ListChauffeurComponent.prototype.ngOnInit = function () {
        console.log('🚀 Composant initialisé');
        this.loadChauffeurs();
    };
    ListChauffeurComponent.prototype.ngAfterViewInit = function () {
        console.log('✅ ngAfterViewInit - Vue complètement initialisée');
        console.log('📊 Nombre de Chauffeurs affichées:', this.filteredChauffeurs.length);
        // Vérifier si les boutons existent dans le DOM
        setTimeout(function () {
            var buttons = document.querySelectorAll('.btn-ghost.danger');
            console.log('🔘 Nombre de boutons "Supprimer" trouvés:', buttons.length);
            buttons.forEach(function (btn, index) {
                console.log("\uD83D\uDD18 Bouton " + (index + 1) + ":", btn);
            });
        }, 100); // Petit délai pour s'assurer que le DOM est complètement rendu
    };
    ListChauffeurComponent.prototype.loadChauffeurs = function () {
        var _this = this;
        console.log('📥 Chargement des Chauffeurs...');
        this.loading = true;
        this.serviceService.getAllChauffeurs().subscribe({
            next: function (data) {
                console.log('✅ Chauffeurs chargées:', data);
                _this.Chauffeurs = data;
                _this.filteredChauffeurs = data;
                _this.loading = false;
            },
            error: function (err) {
                console.error('❌ Erreur de chargement:', err);
                _this.errorMsg = 'Erreur lors du chargement des Chauffeurs';
                _this.loading = false;
            }
        });
    };
    // Méthode pour gérer le clic sur le bouton supprimer
    ListChauffeurComponent.prototype.handleDeleteClick = function (id) {
        console.log('🖱️ Clic sur Supprimer - ID:', id);
        console.log('🔍 Type de ID:', typeof id);
        this.deleteChauffeur(id);
    };
    ListChauffeurComponent.prototype.deleteChauffeur = function (id) {
        var _this = this;
        console.log('🗑️ Tentative de suppression - ID:', id);
        // Vérification que l'ID est valide
        if (!id) {
            console.error('❌ ID invalide:', id);
            this.errorMsg = 'ID de Chauffeur invalide';
            return;
        }
        if (!confirm("Supprimer la Chauffeur " + id + " ?")) {
            console.log('❌ Suppression annulée par l\'utilisateur');
            return;
        }
        console.log('📤 Envoi de la requête DELETE...');
        this.serviceService.deleteChauffeur(id).subscribe({
            next: function () {
                console.log('✅ Suppression réussie pour l\'ID:', id);
                _this.Chauffeurs = _this.Chauffeurs.filter(function (m) { return m.idChauffeur !== id; });
                _this.filteredChauffeurs = _this.filteredChauffeurs.filter(function (m) { return m.idChauffeur !== id; });
                console.log('📊 Chauffeurs restantes:', _this.Chauffeurs.length);
                // Rafraîchir la recherche si nécessaire
                _this.onSearch();
            },
            error: function (err) {
                console.error('❌ Erreur lors de la suppression:', err);
                console.error('🔍 Détails de l\'erreur:', {
                    status: err.status,
                    statusText: err.statusText,
                    message: err.message,
                    error: err.error
                });
                _this.errorMsg = "Erreur lors de la suppression: " + err.status + " - " + err.message;
            }
        });
    };
    ListChauffeurComponent.prototype.onSearch = function () {
        console.log('🔍 Recherche:', this.searchTerm);
        var term = this.searchTerm.toLowerCase().trim();
        if (!term) {
            this.filteredChauffeurs = this.Chauffeurs;
            return;
        }
        this.filteredChauffeurs = this.Chauffeurs.filter(function (m) {
            var _a, _b, _c;
            return ((_a = m.nomChauffeur) === null || _a === void 0 ? void 0 : _a.toLowerCase().includes(term)) || ((_b = m.prenomChauffeur) === null || _b === void 0 ? void 0 : _b.toLowerCase().includes(term)) || ((_c = m.Cin) === null || _c === void 0 ? void 0 : _c.toLowerCase().includes(term));
        });
        console.log('📊 Résultats de recherche:', this.filteredChauffeurs.length);
    };
    ListChauffeurComponent = __decorate([
        core_1.Component({
            selector: 'app-list-chauffeur',
            templateUrl: './list-chauffeur.component.html',
            styleUrl: './list-chauffeur.component.css'
        })
    ], ListChauffeurComponent);
    return ListChauffeurComponent;
}());
exports.ListChauffeurComponent = ListChauffeurComponent;
