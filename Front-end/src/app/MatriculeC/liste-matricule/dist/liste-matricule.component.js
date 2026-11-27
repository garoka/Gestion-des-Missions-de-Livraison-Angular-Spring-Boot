"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ListeMatriculeComponent = void 0;
var core_1 = require("@angular/core");
var ListeMatriculeComponent = /** @class */ (function () {
    function ListeMatriculeComponent(serviceService) {
        this.serviceService = serviceService;
        this.Matricules = [];
        this.filteredMatricules = [];
        this.searchTerm = '';
        this.loading = true;
        this.errorMsg = '';
    }
    ListeMatriculeComponent.prototype.ngOnInit = function () {
        console.log('🚀 Composant initialisé');
        this.loadMatricules();
    };
    ListeMatriculeComponent.prototype.ngAfterViewInit = function () {
        console.log('✅ ngAfterViewInit - Vue complètement initialisée');
        console.log('📊 Nombre de Matricules affichées:', this.filteredMatricules.length);
        // Vérifier si les boutons existent dans le DOM
        setTimeout(function () {
            var buttons = document.querySelectorAll('.btn-ghost.danger');
            console.log('🔘 Nombre de boutons "Supprimer" trouvés:', buttons.length);
            buttons.forEach(function (btn, index) {
                console.log("\uD83D\uDD18 Bouton " + (index + 1) + ":", btn);
            });
        }, 100); // Petit délai pour s'assurer que le DOM est complètement rendu
    };
    ListeMatriculeComponent.prototype.loadMatricules = function () {
        var _this = this;
        console.log('📥 Chargement des Matricules...');
        this.loading = true;
        this.serviceService.getAllMatricules().subscribe({
            next: function (data) {
                console.log('✅ Matricules chargées:', data);
                _this.Matricules = data;
                _this.filteredMatricules = data;
                _this.loading = false;
            },
            error: function (err) {
                console.error('❌ Erreur de chargement:', err);
                _this.errorMsg = 'Erreur lors du chargement des Matricules';
                _this.loading = false;
            }
        });
    };
    // Méthode pour gérer le clic sur le bouton supprimer
    ListeMatriculeComponent.prototype.handleDeleteClick = function (id) {
        console.log('🖱️ Clic sur Supprimer - ID:', id);
        console.log('🔍 Type de ID:', typeof id);
        this.deleteMatricule(id);
    };
    ListeMatriculeComponent.prototype.deleteMatricule = function (id) {
        var _this = this;
        console.log('🗑️ Tentative de suppression - ID:', id);
        // Vérification que l'ID est valide
        if (!id) {
            console.error('❌ ID invalide:', id);
            this.errorMsg = 'ID de Matricule invalide';
            return;
        }
        if (!confirm("Supprimer la Matricule " + id + " ?")) {
            console.log('❌ Suppression annulée par l\'utilisateur');
            return;
        }
        console.log('📤 Envoi de la requête DELETE...');
        this.serviceService.deleteMatricule(id).subscribe({
            next: function () {
                console.log('✅ Suppression réussie pour l\'ID:', id);
                _this.Matricules = _this.Matricules.filter(function (m) { return m.idMatricule !== id; });
                _this.filteredMatricules = _this.filteredMatricules.filter(function (m) { return m.idMatricule !== id; });
                console.log('📊 Matricules restantes:', _this.Matricules.length);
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
    ListeMatriculeComponent.prototype.onSearch = function () {
        console.log('🔍 Recherche:', this.searchTerm);
        var term = this.searchTerm.toLowerCase().trim();
        if (!term) {
            this.filteredMatricules = this.Matricules;
            return;
        }
        this.filteredMatricules = this.Matricules.filter(function (m) {
            var _a, _b, _c, _d;
            return ((_a = m.matricule) === null || _a === void 0 ? void 0 : _a.toLowerCase().includes(term)) || ((_b = m.CodeSerie) === null || _b === void 0 ? void 0 : _b.toLowerCase().includes(term)) || ((_d = (_c = m.chauffeur) === null || _c === void 0 ? void 0 : _c.nomChauffeur) === null || _d === void 0 ? void 0 : _d.toLowerCase().includes(term));
        });
        console.log('📊 Résultats de recherche:', this.filteredMatricules.length);
    };
    ListeMatriculeComponent = __decorate([
        core_1.Component({
            selector: 'app-liste-matricule',
            templateUrl: './liste-matricule.component.html',
            styleUrl: './liste-matricule.component.css'
        })
    ], ListeMatriculeComponent);
    return ListeMatriculeComponent;
}());
exports.ListeMatriculeComponent = ListeMatriculeComponent;
