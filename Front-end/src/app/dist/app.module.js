"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.AppModule = void 0;
var core_1 = require("@angular/core");
var platform_browser_1 = require("@angular/platform-browser");
var app_routing_module_1 = require("./app-routing.module");
var app_component_1 = require("./app.component");
var footer_component_1 = require("./footer/footer.component");
var nav_component_1 = require("./nav/nav.component");
var e404_component_1 = require("./e404/e404.component");
var common_1 = require("@angular/common");
var http_1 = require("@angular/common/http");
var forms_1 = require("@angular/forms");
var forms_2 = require("@angular/forms");
var add_mission_component_1 = require("./MissionC/add-mission/add-mission.component");
var home_component_1 = require("./home/home.component");
var list_mission_component_1 = require("./MissionC/list-mission/list-mission.component");
var http_interceptor_service_1 = require("./service/http-interceptor.service");
var list_chauffeur_component_1 = require("./ChauffeurC/list-chauffeur/list-chauffeur.component");
var liste_matricule_component_1 = require("./MatriculeC/liste-matricule/liste-matricule.component");
var add_matricule_component_1 = require("./MatriculeC/add-matricule/add-matricule.component");
var add_chauffeur_component_1 = require("./ChauffeurC/add-chauffeur/add-chauffeur.component");
var liste_no_affecter_component_1 = require("./MatriculeC/liste-no-affecter/liste-no-affecter.component");
var chauffeur_dispo_component_1 = require("./MissionC/chauffeur-dispo/chauffeur-dispo.component");
var login_component_1 = require("./Auth/login/login.component");
var main_layout_component_1 = require("./layouts/main-layout/main-layout.component");
var auth_layout_component_1 = require("./layouts/auth-layout/auth-layout.component");
var signin_component_1 = require("./Auth/signin/signin.component");
var historique_component_1 = require("./ChauffeurC/historique/historique.component");
var AppModule = /** @class */ (function () {
    function AppModule() {
    }
    AppModule = __decorate([
        core_1.NgModule({
            declarations: [
                app_component_1.AppComponent,
                footer_component_1.FooterComponent,
                nav_component_1.NavComponent,
                e404_component_1.E404Component,
                add_mission_component_1.AddMissionComponent,
                home_component_1.HomeComponent,
                list_mission_component_1.ListMissionComponent,
                list_chauffeur_component_1.ListChauffeurComponent,
                liste_matricule_component_1.ListeMatriculeComponent,
                add_matricule_component_1.AddMatriculeComponent,
                add_chauffeur_component_1.AddChauffeurComponent,
                liste_no_affecter_component_1.ListeNoAffecterComponent,
                chauffeur_dispo_component_1.ChauffeurDispoComponent,
                login_component_1.LoginComponent,
                main_layout_component_1.MainLayoutComponent,
                auth_layout_component_1.AuthLayoutComponent,
                signin_component_1.SigninComponent,
                historique_component_1.HistoriqueComponent
            ],
            imports: [
                platform_browser_1.BrowserModule,
                common_1.CommonModule,
                app_routing_module_1.AppRoutingModule,
                http_1.HttpClientModule,
                forms_1.ReactiveFormsModule,
                forms_2.FormsModule,
            ],
            providers: [
                platform_browser_1.provideClientHydration(),
                {
                    provide: http_1.HTTP_INTERCEPTORS,
                    useClass: http_interceptor_service_1.HttpInterceptorService,
                    multi: true
                }
            ],
            bootstrap: [app_component_1.AppComponent]
        })
    ], AppModule);
    return AppModule;
}());
exports.AppModule = AppModule;
