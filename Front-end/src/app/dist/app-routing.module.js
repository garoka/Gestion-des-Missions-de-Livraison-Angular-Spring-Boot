"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.AppRoutingModule = void 0;
var core_1 = require("@angular/core");
var router_1 = require("@angular/router");
var e404_component_1 = require("./e404/e404.component");
var home_component_1 = require("./home/home.component");
var list_mission_component_1 = require("./MissionC/list-mission/list-mission.component");
var list_chauffeur_component_1 = require("./ChauffeurC/list-chauffeur/list-chauffeur.component");
var liste_matricule_component_1 = require("./MatriculeC/liste-matricule/liste-matricule.component");
var add_matricule_component_1 = require("./MatriculeC/add-matricule/add-matricule.component");
var add_chauffeur_component_1 = require("./ChauffeurC/add-chauffeur/add-chauffeur.component");
var liste_no_affecter_component_1 = require("./MatriculeC/liste-no-affecter/liste-no-affecter.component");
var add_mission_component_1 = require("./MissionC/add-mission/add-mission.component");
var chauffeur_dispo_component_1 = require("./MissionC/chauffeur-dispo/chauffeur-dispo.component");
var login_component_1 = require("./Auth/login/login.component");
var auth_layout_component_1 = require("./layouts/auth-layout/auth-layout.component");
var main_layout_component_1 = require("./layouts/main-layout/main-layout.component");
var signin_component_1 = require("./Auth/signin/signin.component");
var historique_component_1 = require("./ChauffeurC/historique/historique.component");
var routes = [
    {
        path: '',
        component: auth_layout_component_1.AuthLayoutComponent,
        children: [
            { path: 'Login', component: login_component_1.LoginComponent },
            { path: '', redirectTo: 'Login', pathMatch: 'full' } // 👈 ajouté
        ]
    },
    {
        path: '',
        component: main_layout_component_1.MainLayoutComponent,
        children: [
            { path: 'home', component: home_component_1.HomeComponent },
            { path: 'ListeM', component: list_mission_component_1.ListMissionComponent },
            { path: 'ListeCh', component: list_chauffeur_component_1.ListChauffeurComponent },
            { path: 'ListeMAt', component: liste_matricule_component_1.ListeMatriculeComponent },
            { path: 'add-matricule', component: add_matricule_component_1.AddMatriculeComponent },
            { path: 'add-Chauffeur', component: add_chauffeur_component_1.AddChauffeurComponent },
            { path: 'liste-noaff/:idChauffeur', component: liste_no_affecter_component_1.ListeNoAffecterComponent },
            { path: 'add-mission', component: add_mission_component_1.AddMissionComponent },
            { path: 'affecteM/:idMission', component: chauffeur_dispo_component_1.ChauffeurDispoComponent },
            { path: 'historique/:idChauffeur', component: historique_component_1.HistoriqueComponent },
            { path: 'Sign', component: signin_component_1.SigninComponent },
        ]
    },
    { path: '**', component: e404_component_1.E404Component }
];
var AppRoutingModule = /** @class */ (function () {
    function AppRoutingModule() {
    }
    AppRoutingModule = __decorate([
        core_1.NgModule({
            imports: [router_1.RouterModule.forRoot(routes)],
            exports: [router_1.RouterModule]
        })
    ], AppRoutingModule);
    return AppRoutingModule;
}());
exports.AppRoutingModule = AppRoutingModule;
