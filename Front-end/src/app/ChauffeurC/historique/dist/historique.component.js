"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.HistoriqueComponent = void 0;
var core_1 = require("@angular/core");
var HistoriqueComponent = /** @class */ (function () {
    function HistoriqueComponent(serviceService, route, router) {
        this.serviceService = serviceService;
        this.route = route;
        this.router = router;
        this.missions = [];
        this.filteredMissions = [];
        this.loading = true;
        this.errorMsg = '';
        this.chauffeurId = null;
        this.searchTerm = '';
    }
    HistoriqueComponent.prototype.ngOnInit = function () {
        var _this = this;
        console.log('🚀 Composant Historique initialisé');
        // Récupérer l'ID du chauffeur depuis les paramètres de la route
        this.route.paramMap.subscribe(function (params) {
            var id = params.get('idChauffeur');
            if (id) {
                _this.chauffeurId = +id;
                console.log('📋 ID du chauffeur:', _this.chauffeurId);
                _this.loadMissionHistory();
            }
            else {
                console.error('❌ Aucun ID de chauffeur trouvé');
                _this.errorMsg = 'ID de chauffeur manquant';
                _this.loading = false;
            }
        });
    };
    HistoriqueComponent.prototype.loadMissionHistory = function () {
        var _this = this;
        console.log('📥 Chargement de l\'historique des missions...');
        this.loading = true;
        this.errorMsg = '';
        if (!this.chauffeurId) {
            this.errorMsg = 'ID de chauffeur invalide';
            this.loading = false;
            return;
        }
        this.serviceService.Historique(this.chauffeurId).subscribe({
            next: function (data) {
                console.log('✅ Missions chargées:', data);
                _this.missions = data;
                _this.filteredMissions = data;
                _this.loading = false;
            },
            error: function (err) {
                console.error('❌ Erreur de chargement:', err);
                _this.errorMsg = "Erreur lors du chargement de l'historique: " + err.status + " - " + err.message;
                _this.loading = false;
            }
        });
    };
    HistoriqueComponent.prototype.onSearch = function () {
        console.log('🔍 Recherche:', this.searchTerm);
        var term = this.searchTerm.toLowerCase().trim();
        if (!term) {
            this.filteredMissions = this.missions;
            return;
        }
        this.filteredMissions = this.missions.filter(function (m) {
            var _a, _b, _c;
            return ((_a = m.nomMission) === null || _a === void 0 ? void 0 : _a.toLowerCase().includes(term)) || ((_b = m.destination) === null || _b === void 0 ? void 0 : _b.toLowerCase().includes(term)) || ((_c = m.type) === null || _c === void 0 ? void 0 : _c.toLowerCase().includes(term));
        });
        console.log('📊 Résultats de recherche:', this.filteredMissions.length);
    };
    HistoriqueComponent.prototype.goBack = function () {
        console.log('🔙 Retour à la liste des chauffeurs');
        this.router.navigate(['/ListeCh']);
    };
    HistoriqueComponent = __decorate([
        core_1.Component({
            selector: 'app-historique',
            templateUrl: './historique.component.html',
            styleUrl: './historique.component.css'
        })
    ], HistoriqueComponent);
    return HistoriqueComponent;
}());
exports.HistoriqueComponent = HistoriqueComponent;
