import { Mission } from "./mission";
import { Matricule } from "./matricule";
export interface Chauffeur {
idChauffeur:number;
nomChauffeur:string;
prenomChauffeur:string;
Cin:string;
NumeroTelephone:string;
EtatChauffeur:boolean;
missions?:Mission[];
matricule:Matricule;




}
