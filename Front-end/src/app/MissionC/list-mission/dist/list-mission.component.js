"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ListMissionComponent = void 0;
var core_1 = require("@angular/core");
var ListMissionComponent = /** @class */ (function () {
    function ListMissionComponent(serviceService) {
        this.serviceService = serviceService;
        this.missions = [];
        this.filteredMissions = [];
        this.searchTerm = '';
        this.loading = true;
        this.errorMsg = '';
        this.validatingMissionId = null;
        this.successMsg = '';
        this.filterOngoing = false;
    }
    ListMissionComponent.prototype.ngOnInit = function () {
        console.log('🚀 Composant initialisé');
        this.loadMissions();
    };
    ListMissionComponent.prototype.ngAfterViewInit = function () {
        console.log('✅ ngAfterViewInit - Vue complètement initialisée');
        console.log('📊 Nombre de missions affichées:', this.filteredMissions.length);
        // Vérifier si les boutons existent dans le DOM
        setTimeout(function () {
            var buttons = document.querySelectorAll('.btn-ghost.danger');
            console.log('🔘 Nombre de boutons "Supprimer" trouvés:', buttons.length);
            buttons.forEach(function (btn, index) {
                console.log("\uD83D\uDD18 Bouton " + (index + 1) + ":", btn);
            });
        }, 100); // Petit délai pour s'assurer que le DOM est complètement rendu
    };
    ListMissionComponent.prototype.loadMissions = function () {
        var _this = this;
        console.log('📥 Chargement des missions...');
        this.loading = true;
        this.serviceService.getAllmission().subscribe({
            next: function (data) {
                console.log('✅ Missions chargées:', data);
                _this.missions = data;
                _this.filteredMissions = data;
                _this.loading = false;
            },
            error: function (err) {
                console.error('❌ Erreur de chargement:', err);
                _this.errorMsg = 'Erreur lors du chargement des missions';
                _this.loading = false;
            }
        });
    };
    // Méthode pour gérer le clic sur le bouton supprimer
    ListMissionComponent.prototype.handleDeleteClick = function (id) {
        console.log('🖱️ Clic sur Supprimer - ID:', id);
        console.log('🔍 Type de ID:', typeof id);
        this.deleteMission(id);
    };
    ListMissionComponent.prototype.valide = function (id) {
        var _this = this;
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
            next: function () {
                console.log('✅ Mission validée avec succès - ID:', id);
                _this.successMsg = 'Mission validée avec succès !';
                _this.validatingMissionId = null;
                // Mettre à jour la liste après validation
                setTimeout(function () {
                    _this.loadMissions();
                    _this.successMsg = '';
                }, 2000);
            },
            error: function (err) {
                console.error('❌ Erreur lors de la validation:', err);
                console.error('🔍 Détails:', err);
                _this.validatingMissionId = null;
                _this.errorMsg = "Erreur lors de la validation : " + err.status + " - " + err.message;
            }
        });
    };
    ListMissionComponent.prototype.deleteMission = function (id) {
        var _this = this;
        console.log('🗑️ Tentative de suppression - ID:', id);
        // Vérification que l'ID est valide
        if (!id) {
            console.error('❌ ID invalide:', id);
            this.errorMsg = 'ID de mission invalide';
            return;
        }
        if (!confirm("Supprimer la mission " + id + " ?")) {
            console.log('❌ Suppression annulée par l\'utilisateur');
            return;
        }
        console.log('📤 Envoi de la requête DELETE...');
        this.serviceService.deletemission(id).subscribe({
            next: function () {
                console.log('✅ Suppression réussie pour l\'ID:', id);
                _this.missions = _this.missions.filter(function (m) { return m.idMission !== id; });
                _this.filteredMissions = _this.filteredMissions.filter(function (m) { return m.idMission !== id; });
                console.log('📊 Missions restantes:', _this.missions.length);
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
    ListMissionComponent.prototype.onSearch = function () {
        console.log('🔍 Recherche:', this.searchTerm);
        var term = this.searchTerm.toLowerCase().trim();
        var filtered = this.missions;
        // Appliquer le filtre d'état (En cours seulement)
        if (this.filterOngoing) {
            console.log('🔄 Filtrage: Affichage des missions "En cours" uniquement');
            filtered = filtered.filter(function (m) { return !m.EtatMission; });
        }
        // Appliquer la recherche par terme
        if (!term) {
            this.filteredMissions = filtered;
            return;
        }
        this.filteredMissions = filtered.filter(function (m) {
            var _a, _b, _c;
            return ((_a = m.nomMission) === null || _a === void 0 ? void 0 : _a.toLowerCase().includes(term)) || ((_b = m.destination) === null || _b === void 0 ? void 0 : _b.toLowerCase().includes(term)) || ((_c = m.type) === null || _c === void 0 ? void 0 : _c.toLowerCase().includes(term));
        });
        console.log('📊 Résultats de recherche:', this.filteredMissions.length);
    };
    ListMissionComponent.prototype.toggleFilterOngoing = function () {
        console.log('🔄 Basculement du filtre "En cours"');
        this.filterOngoing = !this.filterOngoing;
        console.log('📋 Filtre activé:', this.filterOngoing);
        this.onSearch();
    };
    ListMissionComponent = __decorate([
        core_1.Component({
            selector: 'app-list-mission',
            templateUrl: './list-mission.component.html',
            styleUrl: './list-mission.component.css'
        })
    ], ListMissionComponent);
    return ListMissionComponent;
}());
exports.ListMissionComponent = ListMissionComponent;
