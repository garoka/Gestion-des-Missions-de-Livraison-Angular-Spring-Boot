import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { E404Component } from './e404/e404.component';
import { HomeComponent } from './home/home.component';
import { ListMissionComponent } from './MissionC/list-mission/list-mission.component';
import { ListChauffeurComponent } from './ChauffeurC/list-chauffeur/list-chauffeur.component';
import { ListeMatriculeComponent } from './MatriculeC/liste-matricule/liste-matricule.component';
import { AddMatriculeComponent } from './MatriculeC/add-matricule/add-matricule.component';
import { AddChauffeurComponent } from './ChauffeurC/add-chauffeur/add-chauffeur.component';
import { ListeNoAffecterComponent } from './MatriculeC/liste-no-affecter/liste-no-affecter.component';
import { AddMissionComponent } from './MissionC/add-mission/add-mission.component';
import { ChauffeurDispoComponent } from './MissionC/chauffeur-dispo/chauffeur-dispo.component';
import { LoginComponent } from './Auth/login/login.component';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { SigninComponent } from './Auth/signin/signin.component';
import { HistoriqueComponent } from './ChauffeurC/historique/historique.component';
const routes: Routes = [
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      { path: 'Login', component: LoginComponent },
      { path: '', redirectTo: 'Login', pathMatch: 'full' } // 👈 ajouté
    ]
  },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: 'home', component: HomeComponent },
      { path: 'ListeM', component: ListMissionComponent },
      { path: 'ListeCh', component: ListChauffeurComponent },
      { path: 'ListeMAt', component: ListeMatriculeComponent },
      { path: 'add-matricule', component: AddMatriculeComponent },
      { path: 'add-Chauffeur', component: AddChauffeurComponent },
      { path: 'liste-noaff/:idChauffeur', component: ListeNoAffecterComponent },
      { path: 'add-mission', component: AddMissionComponent },
      { path: 'affecteM/:idMission', component: ChauffeurDispoComponent },
      { path: 'historique/:idChauffeur', component: HistoriqueComponent },
        { path: 'Sign', component: SigninComponent },
    ]
  },
  { path: '**', component: E404Component }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
