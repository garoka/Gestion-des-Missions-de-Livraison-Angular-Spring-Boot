// service.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Mission } from '../models/mission';
import { Chauffeur } from '../models/chauffeur';
import { Matricule } from '../models/matricule';
import { User } from '../models/user';
import { LoginRequest } from '../models/login-request';
import { LoginResponse } from '../models/login-response';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {

  constructor(private http: HttpClient) { }

  // ============ URLS DES APIS ============
  private apiMission = "http://localhost:8077/api/mission";
  private apiChauffeur = "http://localhost:8077/api/chauffeur";
  private apiMatricule = "http://localhost:8077/api/matricule";

  private apiUser = "http://localhost:8077/api/user";

  // ============ SERVICES POUR MISSION ============
  
  getAllmission(): Observable<Mission[]> {
    return this.http.get<Mission[]>(this.apiMission + '/all');
  }
  Historique(id:number):Observable<Mission[]>{
    return this.http.get<Mission[]>(this.apiMission + '/Historique/' + id);
  }

  getmissionById(id: number): Observable<Mission> {
    return this.http.get<Mission>(this.apiMission + '/' + id);
  }

  addmission(p: Mission): Observable<Mission> {
    return this.http.post<Mission>(this.apiMission + '/add', p);
  }

  deletemission(id: number): Observable<void> {
    return this.http.delete<void>(this.apiMission + '/delete/' + id);
  }

  updatemission(p: Mission, id: number): Observable<Mission> {
    return this.http.put<Mission>(this.apiMission + '/' + id, p);
  }
  affect(idM: number, idC: number): Observable<void> {
  return this.http.put<void>(
    `${this.apiMission}/affecterMission/${idM}/${idC}`,
    {} // body vide, requis par certains backends pour un PUT
  );
}
  Termin(idMission: number):Observable<void>{ 
  return this.http.put<void>(
   `${this.apiMission}/TerminerMission/${idMission}`,
    {} 
  );
}


  // ============ SERVICES POUR CHAUFFEUR ============

  getAllChauffeurs(): Observable<Chauffeur[]> {
    return this.http.get<Chauffeur[]>(this.apiChauffeur + '/all');
  }

  getChauffeurById(id: number): Observable<Chauffeur> {
    return this.http.get<Chauffeur>(this.apiChauffeur + '/' + id);
  }

  addChauffeur(chauffeur: Chauffeur): Observable<Chauffeur> {
    return this.http.post<Chauffeur>(this.apiChauffeur + '/add', chauffeur);
  }

  deleteChauffeur(id: number): Observable<void> {
    return this.http.delete<void>(this.apiChauffeur + '/' + id);
  }

  getAvailableChauffeurs(): Observable<Chauffeur[]> {
    return this.http.get<Chauffeur[]>(this.apiChauffeur + '/available');
  }

  affecterMissionAChauffeur(missionId: number, chauffeurId: number): Observable<void> {
    return this.http.put<void>(this.apiChauffeur + `/affecterMission/${missionId}/${chauffeurId}`, {});
  }
 updateChauffeur(chauffeur: Chauffeur, id: number): Observable<Chauffeur> {
  return this.http.put<Chauffeur>(this.apiChauffeur + '/update/' + id, chauffeur);
}
 checkCinExists(cin: string): Observable<boolean> {
  return this.http.get<boolean>(`${this.apiChauffeur}/check/${cin}`);
}



  // ============ SERVICES POUR MATRICULE ============

  getAllMatricules(): Observable<Matricule[]> {
    return this.http.get<Matricule[]>(this.apiMatricule + '/all');
  }

  getMatriculeById(id: number): Observable<Matricule> {
    return this.http.get<Matricule>(this.apiMatricule + '/' + id);
  }

  addMatricule(matricule: Matricule): Observable<Matricule> {
    return this.http.post<Matricule>(this.apiMatricule + '/add', matricule);
  }

  deleteMatricule(id: number): Observable<void> {
    return this.http.delete<void>(this.apiMatricule + '/delete/' + id);
  }

  getAvailableMatricules(): Observable<Matricule[]> {
    return this.http.get<Matricule[]>(this.apiMatricule + '/available');
  }
  updateMatricule(matricule: Matricule, id: number): Observable<Matricule> {
  return this.http.put<Matricule>(this.apiMatricule + '/Update/' + id, matricule);
}
 affecteMatriucleToChauffeur(idMatricule: number, idChauffeur: number): Observable<void> {
  return this.http.put<void>(
    `${this.apiMatricule}/affecterMatriculeToChauffeur/${idMatricule}/${idChauffeur}`,
    {}
  );
}
  // ============ SERVICES POUR User ============

  addUser(user: User): Observable<User> {
    return this.http.post<User>(this.apiUser + '/add', user);
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(this.apiUser + '/' + id);
  }

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUser + '/all');
  }

  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(this.apiUser + '/' + id);
  }
 login(loginRequest: LoginRequest): Observable<LoginResponse> {
  return this.http.post<LoginResponse>(this.apiUser + '/login', loginRequest);
}


}