import type {SheetCard} from './sheet-card-model';
import type {TalentRecord} from './talent-api';
import type {Annotation,Colour} from './styles-colors-model';
export type CardFolder={cardOrder?:string[];id:string;name:string;count:number;pdfReady:boolean};
export type PublicCard={iconData?:string;id:string;name:string;description:string;iconId:string|null;folderId:string;type:'faction'|'archetype'|'klanarchia';pdfReady:boolean;pdfStatus?:'missing'|'outdated'|'current'};
export type PublicCataloguePage={items:PublicCard[];hasMore:boolean;folders:CardFolder[];icons:Record<string,string>};
export type CardSnapshot={fingerprint:string;languageOptions?:{id:number;name:string;description:string}[];card:SheetCard;talentRecords:TalentRecord[];palette:{colours:Colour[];annotations:Annotation[]}};
export const folderCovers:Record<string,string>={klanarchia:new URL('./assets/card-folders/klanarchia.webp',import.meta.url).href,'krew-lodowej-zmarzliny':new URL('./assets/card-folders/krew-lodowej-zmarzliny.webp',import.meta.url).href};

export function cardTypeGroups<T extends {id:string}>(items:T[],folderId:string,type:(item:T)=>PublicCard['type'],order:string[]=[]){const rank=new Map(order.map((id,i)=>[id,i]));if(order.length)items=[...items].sort((a,b)=>(rank.get(a.id)??Number.MAX_SAFE_INTEGER)-(rank.get(b.id)??Number.MAX_SAFE_INTEGER));if(folderId!=='klanarchia')return [{id:'all',title:'',items}];return [{id:'faction',title:'Karty frakcji',items:items.filter(c=>type(c)==='faction')},{id:'archetype',title:'Karty archetypów',items:items.filter(c=>type(c)==='archetype')},{id:'klanarchia',title:'Karty Klanarchii',items:items.filter(c=>type(c)==='klanarchia')}];}
