export interface Profile{id:number;fullName:string;email:string;studentId:string;phone:string;role:string;zone:string}
export interface InspectionType{id:number;name:string}
export interface Photo{id:number;url:string}
export interface Inspection{id:number;code:string;siteName:string;typeName:string;typeId:number;inspectedAt:string;status:'Conforme'|'No conforme';severity?:string|null;observations?:string|null;followUp?:string|null;photos:Photo[]}