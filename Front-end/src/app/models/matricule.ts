import { Chauffeur } from "./chauffeur";
export interface Matricule {
    idMatricule:number;
    matricule:string;
    CodeSerie: string;
    etat:boolean;
    chauffeur?:Chauffeur;



}
