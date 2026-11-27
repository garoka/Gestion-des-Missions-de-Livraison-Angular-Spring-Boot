"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ListeNoAffecterComponent = void 0;
var core_1 = require("@angular/core");
var ListeNoAffecterComponent = /** @class */ (function () {
    function ListeNoAffecterComponent(serviceService, activatedRoute, route) {
        this.serviceService = serviceService;
        this.activatedRoute = activatedRoute;
        this.route = route;
        this.Matricules = [];
        this.filteredMatricules = [];
        this.searchTerm = '';
        this.loading = true;
        this.errorMsg = '';
    }
    ListeNoAffecterComponent.prototype.ngOnInit = function () {
        // Récupère l'ID du chauffeur depuis l'URL, ex: /liste-no-affecter/5
        this.idChauffeur = this.activatedRoute.snapshot.params['idChauffeur'];
        console.log('🚗 ID Chauffeur récupéré:', this.idChauffeur);
        this.loadMatricules();
    };
    ListeNoAffecterComponent.prototype.loadMatricules = function () {
        var _this = this;
        this.loading = true;
        this.serviceService.getAvailableMatricules().subscribe({
            next: function (data) {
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
    ListeNoAffecterComponent.prototype.onSearch = function () {
        var term = this.searchTerm.toLowerCase().trim();
        if (!term) {
            this.filteredMatricules = this.Matricules;
            return;
        }
        this.filteredMatricules = this.Matricules.filter(function (m) {
            var _a, _b;
            return ((_a = m.matricule) === null || _a === void 0 ? void 0 : _a.toLowerCase().includes(term)) || ((_b = m.CodeSerie) === null || _b === void 0 ? void 0 : _b.toLowerCase().includes(term));
        });
    };
    ListeNoAffecterComponent.prototype.affecter = function (idMatricule) {
        var _this = this;
        if (!this.idChauffeur) {
            console.error('❌ Aucun ID de chauffeur disponible');
            this.errorMsg = "Impossible d'affecter : chauffeur introuvable.";
            return;
        }
        this.serviceService.affecteMatriucleToChauffeur(idMatricule, this.idChauffeur).subscribe({
            next: function () {
                console.log("\u2705 Matricule " + idMatricule + " affect\u00E9 au chauffeur " + _this.idChauffeur);
                // Retire le matricule affecté de la liste affichée
                _this.Matricules = _this.Matricules.filter(function (m) { return m.idMatricule !== idMatricule; });
                _this.filteredMatricules = _this.filteredMatricules.filter(function (m) { return m.idMatricule !== idMatricule; });
                _this.route.navigate(['/ListeCh']);
            },
            error: function (err) {
                console.error('❌ Erreur lors de l\'affectation:', err);
                _this.errorMsg = "Erreur lors de l'affectation du matricule.";
            }
        });
    };
    ListeNoAffecterComponent = __decorate([
        core_1.Component({
            selector: 'app-liste-no-affecter',
            templateUrl: './liste-no-affecter.component.html',
            styleUrl: './liste-no-affecter.component.css'
        })
    ], ListeNoAffecterComponent);
    return ListeNoAffecterComponent;
}());
exports.ListeNoAffecterComponent = ListeNoAffecterComponent;
