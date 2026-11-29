import type {SheetCard} from './sheet-card-model';
import type {TalentRecord} from './talent-api';
import type {Annotation,Colour} from './styles-colors-model';
export type CardFolder={id:string;name:string;count:number;pdfReady:boolean};
export type PublicCard={id:string;name:string;description:string;iconId:string|null;folderId:string;type:'faction'|'archetype'|'character';pdfReady:boolean};
export type CardSnapshot={fingerprint:string;languageOptions?:{id:number;name:string;description:string}[];card:SheetCard;talentRecords:TalentRecord[];palette:{colours:Colour[];annotations:Annotation[]}};
export const folderCovers:Record<string,string>={klanarchia:new URL('./assets/card-folders/klanarchia.webp',import.meta.url).href,'krew-lodowej-zmarzliny':new URL('./assets/card-folders/krew-lodowej-zmarzliny.webp',import.meta.url).href};

export function cardTypeGroups<T>(items:T[],folderId:string,type:(item:T)=>PublicCard['type']){if(folderId!=='klanarchia')return [{id:'all',title:'',items}];const characters=items.filter(c=>type(c)==='character');return [{id:'faction',title:'Karty frakcji',items:items.filter(c=>type(c)==='faction')},{id:'archetype',title:'Karty archetypów',items:items.filter(c=>type(c)==='archetype')},...(characters.length?[{id:'character',title:'Karty postaci',items:characters}]:[])];}
