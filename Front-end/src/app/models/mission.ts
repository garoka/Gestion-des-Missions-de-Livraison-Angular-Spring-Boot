import { Chauffeur } from "./chauffeur";
export interface Mission {
    idMission:number;
    nomMission:string;
    descriptionMission:string;
    dateDebutMission:string;
    dateFinMission:string;
    EtatMission:boolean;
    destination:string;
    Plan:string;
    product:string;
    type:string;
    chauffeur?: Chauffeur;

    


}
