import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FooterComponent } from './footer/footer.component';
import { NavComponent } from './nav/nav.component';
import { E404Component } from './e404/e404.component';

import { CommonModule } from '@angular/common';
import { HttpClientModule ,HTTP_INTERCEPTORS} from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { AddMissionComponent } from './MissionC/add-mission/add-mission.component';
import { HomeComponent } from './home/home.component';
import { ListMissionComponent } from './MissionC/list-mission/list-mission.component';
import { HttpInterceptorService } from './service/http-interceptor.service';
import { ListChauffeurComponent } from './ChauffeurC/list-chauffeur/list-chauffeur.component';
import { ListeMatriculeComponent } from './MatriculeC/liste-matricule/liste-matricule.component';
import { AddMatriculeComponent } from './MatriculeC/add-matricule/add-matricule.component';
import { AddChauffeurComponent } from './ChauffeurC/add-chauffeur/add-chauffeur.component';
import { ListeNoAffecterComponent } from './MatriculeC/liste-no-affecter/liste-no-affecter.component';
import { ChauffeurDispoComponent } from './MissionC/chauffeur-dispo/chauffeur-dispo.component';
import { LoginComponent } from './Auth/login/login.component';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { SigninComponent } from './Auth/signin/signin.component';
import { HistoriqueComponent } from './ChauffeurC/historique/historique.component';

@NgModule({
  declarations: [
    AppComponent,
    FooterComponent,
    NavComponent,
    E404Component,
    AddMissionComponent,
    HomeComponent,
    ListMissionComponent,
    ListChauffeurComponent,
    ListeMatriculeComponent,
    AddMatriculeComponent,
    AddChauffeurComponent,
    ListeNoAffecterComponent,
    ChauffeurDispoComponent,
    LoginComponent,
    MainLayoutComponent,
    AuthLayoutComponent,
    SigninComponent,
    HistoriqueComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
  ],
  providers: [
    provideClientHydration(),
     {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpInterceptorService,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }