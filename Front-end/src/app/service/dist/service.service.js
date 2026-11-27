"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ServiceService = void 0;
// service.service.ts
var core_1 = require("@angular/core");
var ServiceService = /** @class */ (function () {
    function ServiceService(http) {
        this.http = http;
        // ============ URLS DES APIS ============
        this.apiMission = "http://localhost:8077/api/mission";
        this.apiChauffeur = "http://localhost:8077/api/chauffeur";
        this.apiMatricule = "http://localhost:8077/api/matricule";
        this.apiUser = "http://localhost:8077/api/user";
    }
    // ============ SERVICES POUR MISSION ============
    ServiceService.prototype.getAllmission = function () {
        return this.http.get(this.apiMission + '/all');
    };
    ServiceService.prototype.Historique = function (id) {
        return this.http.get(this.apiMission + '/Historique/' + id);
    };
    ServiceService.prototype.getmissionById = function (id) {
        return this.http.get(this.apiMission + '/' + id);
    };
    ServiceService.prototype.addmission = function (p) {
        return this.http.post(this.apiMission + '/add', p);
    };
    ServiceService.prototype.deletemission = function (id) {
        return this.http["delete"](this.apiMission + '/delete/' + id);
    };
    ServiceService.prototype.updatemission = function (p, id) {
        return this.http.put(this.apiMission + '/' + id, p);
    };
    ServiceService.prototype.affect = function (idM, idC) {
        return this.http.put(this.apiMission + "/affecterMission/" + idM + "/" + idC, {} // body vide, requis par certains backends pour un PUT
        );
    };
    ServiceService.prototype.Termin = function (idMission) {
        return this.http.put(this.apiMission + "/TerminerMission/" + idMission, {});
    };
    // ============ SERVICES POUR CHAUFFEUR ============
    ServiceService.prototype.getAllChauffeurs = function () {
        return this.http.get(this.apiChauffeur + '/all');
    };
    ServiceService.prototype.getChauffeurById = function (id) {
        return this.http.get(this.apiChauffeur + '/' + id);
    };
    ServiceService.prototype.addChauffeur = function (chauffeur) {
        return this.http.post(this.apiChauffeur + '/add', chauffeur);
    };
    ServiceService.prototype.deleteChauffeur = function (id) {
        return this.http["delete"](this.apiChauffeur + '/' + id);
    };
    ServiceService.prototype.getAvailableChauffeurs = function () {
        return this.http.get(this.apiChauffeur + '/available');
    };
    ServiceService.prototype.affecterMissionAChauffeur = function (missionId, chauffeurId) {
        return this.http.put(this.apiChauffeur + ("/affecterMission/" + missionId + "/" + chauffeurId), {});
    };
    ServiceService.prototype.updateChauffeur = function (chauffeur, id) {
        return this.http.put(this.apiChauffeur + '/update/' + id, chauffeur);
    };
    ServiceService.prototype.checkCinExists = function (cin) {
        return this.http.get(this.apiChauffeur + "/check/" + cin);
    };
    // ============ SERVICES POUR MATRICULE ============
    ServiceService.prototype.getAllMatricules = function () {
        return this.http.get(this.apiMatricule + '/all');
    };
    ServiceService.prototype.getMatriculeById = function (id) {
        return this.http.get(this.apiMatricule + '/' + id);
    };
    ServiceService.prototype.addMatricule = function (matricule) {
        return this.http.post(this.apiMatricule + '/add', matricule);
    };
    ServiceService.prototype.deleteMatricule = function (id) {
        return this.http["delete"](this.apiMatricule + '/delete/' + id);
    };
    ServiceService.prototype.getAvailableMatricules = function () {
        return this.http.get(this.apiMatricule + '/available');
    };
    ServiceService.prototype.updateMatricule = function (matricule, id) {
        return this.http.put(this.apiMatricule + '/Update/' + id, matricule);
    };
    ServiceService.prototype.affecteMatriucleToChauffeur = function (idMatricule, idChauffeur) {
        return this.http.put(this.apiMatricule + "/affecterMatriculeToChauffeur/" + idMatricule + "/" + idChauffeur, {});
    };
    // ============ SERVICES POUR User ============
    ServiceService.prototype.addUser = function (user) {
        return this.http.post(this.apiUser + '/add', user);
    };
    ServiceService.prototype.getUserById = function (id) {
        return this.http.get(this.apiUser + '/' + id);
    };
    ServiceService.prototype.getAllUsers = function () {
        return this.http.get(this.apiUser + '/all');
    };
    ServiceService.prototype.deleteUser = function (id) {
        return this.http["delete"](this.apiUser + '/' + id);
    };
    ServiceService.prototype.login = function (loginRequest) {
        return this.http.post(this.apiUser + '/login', loginRequest);
    };
    ServiceService = __decorate([
        core_1.Injectable({
            providedIn: 'root'
        })
    ], ServiceService);
    return ServiceService;
}());
exports.ServiceService = ServiceService;
