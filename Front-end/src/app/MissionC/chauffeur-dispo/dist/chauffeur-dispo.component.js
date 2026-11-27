"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ChauffeurDispoComponent = void 0;
var core_1 = require("@angular/core");
var ChauffeurDispoComponent = /** @class */ (function () {
    function ChauffeurDispoComponent(serviceService, activatedRoute, route) {
        this.serviceService = serviceService;
        this.activatedRoute = activatedRoute;
        this.route = route;
        this.chauffeurs = [];
        this.filteredChauffeurs = [];
        this.searchTerm = '';
        this.loading = true;
        this.errorMsg = '';
    }
    ChauffeurDispoComponent.prototype.ngOnInit = function () {
        // Récupère l'ID de la mission depuis l'URL, ex: /chauffeur-dispo/12
        this.idMission = this.activatedRoute.snapshot.params['idMission'];
        console.log('🚚 ID Mission récupéré:', this.idMission);
        this.loadChauffeurs();
    };
    ChauffeurDispoComponent.prototype.loadChauffeurs = function () {
        var _this = this;
        this.loading = true;
        this.serviceService.getAvailableChauffeurs().subscribe({
            next: function (data) {
                _this.chauffeurs = data;
                _this.filteredChauffeurs = data;
                _this.loading = false;
            },
            error: function (err) {
                console.error('❌ Erreur de chargement:', err);
                _this.errorMsg = 'Erreur lors du chargement des chauffeurs';
                _this.loading = false;
            }
        });
    };
    ChauffeurDispoComponent.prototype.onSearch = function () {
        var term = this.searchTerm.toLowerCase().trim();
        if (!term) {
            this.filteredChauffeurs = this.chauffeurs;
            return;
        }
        this.filteredChauffeurs = this.chauffeurs.filter(function (c) {
            var _a, _b, _c, _d;
            return ((_a = c.nomChauffeur) === null || _a === void 0 ? void 0 : _a.toLowerCase().includes(term)) || ((_b = c.prenomChauffeur) === null || _b === void 0 ? void 0 : _b.toLowerCase().includes(term)) || ((_c = c.Cin) === null || _c === void 0 ? void 0 : _c.toLowerCase().includes(term)) || ((_d = c.NumeroTelephone) === null || _d === void 0 ? void 0 : _d.toLowerCase().includes(term));
        });
    };
    ChauffeurDispoComponent.prototype.affecter = function (idChauffeur) {
        var _this = this;
        if (!this.idMission) {
            console.error('❌ Aucun ID de mission disponible');
            this.errorMsg = "Impossible d'affecter : mission introuvable.";
            return;
        }
        this.serviceService.affecterMissionAChauffeur(this.idMission, idChauffeur).subscribe({
            next: function () {
                console.log("\u2705 Mission " + _this.idMission + " affect\u00E9e au chauffeur " + idChauffeur);
                // Retire le chauffeur affecté de la liste affichée
                _this.chauffeurs = _this.chauffeurs.filter(function (c) { return c.idChauffeur !== idChauffeur; });
                _this.filteredChauffeurs = _this.filteredChauffeurs.filter(function (c) { return c.idChauffeur !== idChauffeur; });
                _this.route.navigate(['/ListeM']);
            },
            error: function (err) {
                console.error('❌ Erreur lors de l\'affectation:', err);
                _this.errorMsg = "Erreur lors de l'affectation de la mission.";
            }
        });
    };
    ChauffeurDispoComponent = __decorate([
        core_1.Component({
            selector: 'app-chauffeur-dispo',
            templateUrl: './chauffeur-dispo.component.html',
            styleUrl: './chauffeur-dispo.component.css'
        })
    ], ChauffeurDispoComponent);
    return ChauffeurDispoComponent;
}());
exports.ChauffeurDispoComponent = ChauffeurDispoComponent;
