export const traitNames={charisma:'Charyzma',awareness:'Czujność',craft:'Fach',strength:'Krzepa',wisdom:'Mądrość',parkour:'Parkour',precision:'Precyzja',invocation:'Zaklinanie',coldBlood:'Zimna krew'} as const;
export type TraitKey=keyof typeof traitNames;
export type ArchetypeOption={id:string;name:string;traitDefaults:Partial<Record<TraitKey,number>>};
export function matchingArchetype<T extends {name:string}>(name:string,items:T[]){const key=(v:string)=>v.trim().normalize('NFC').toLocaleLowerCase('pl');return items.find(a=>key(a.name)===key(name));}
