export type TalentReferenceEntry={id:string;name:string};
export const referenceName=(name:string)=>name.normalize('NFC').replace(/[\s\u00a0]+/g,' ').trim().toLocaleLowerCase('pl');
export function talentReferences(text:string){return [...text.matchAll(/\[talent:[ \t]*([^\[\]]+)\]/g)].map(match=>{const body=match[1].trim(),linked=/^([A-Z0-9]{4}-[A-Z0-9]{4})\|[ \t]*(.*)$/.exec(body);return {token:match[0],id:linked?.[1],name:linked?linked[2]:body};});}
export function referenceMatches(reference:{id?:string;name:string},entries:TalentReferenceEntry[]){return entries.filter(entry=>reference.id?entry.id===reference.id:referenceName(entry.name)===referenceName(reference.name));}
