import {activeSheetComponents} from './sheet-template-model';
import {talentAvailabilityField} from './talent-availability';
import {useEffect,useRef,useState} from 'react';
import {printCharacterCard} from './print-character-card';
import {request} from './editor-api';
import SheetCardCanvas from './SheetCardCanvas';
import PrivateSheetImage from './PrivateSheetImage';
import {AspectStyleContext} from './AspectFlow';
import type {SheetCard} from './sheet-card-model';
import type {TalentRecord} from './talent-api';
import type {Annotation,Colour} from './styles-colors-model';
import './sheet-template.css';
import './sheet-card.css';

type PublicCard={id:string;name:string;description:string;iconId:string|null};
type PersonalCard={id:string;revision:number;sourceId:string;snapshot:{card:SheetCard;talentRecords:TalentRecord[];palette:{colours:Colour[];annotations:Annotation[]}}};
async function list<T>(path:string){const items:T[]=[];for(let page=1;;page++){const r=await request<{items:T[];hasMore:boolean}>(path+'?page='+page);items.push(...r.items);if(!r.hasMore)return items;}}
export default function PersonalCards({active}:{active:boolean}){
 const [catalogue,setCatalogue]=useState<PublicCard[]>([]),[item,setItem]=useState<PersonalCard|null>(null),[saved,setSaved]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const root=useRef<HTMLElement>(null),current=useRef(item);current.current=item;
 const dirty=!!item&&JSON.stringify(item.snapshot)!==saved,card=item?.snapshot.card;
 async function refresh(){setBusy(true);setError('');try{setCatalogue(await list<PublicCard>('public-cards'));}catch(e){setError((e as Error).message);}finally{setBusy(false);}}
 useEffect(()=>{if(active&&!item)void refresh();},[active]);
 useEffect(()=>{const warn=(e:BeforeUnloadEvent)=>{if(dirty){e.preventDefault();e.returnValue='';}};window.addEventListener('beforeunload',warn);return()=>window.removeEventListener('beforeunload',warn);},[dirty]);
 useEffect(()=>{const back=(e:Event)=>{if(busy||dirty&&!window.confirm('Porzucić niezapisane zmiany i wrócić do listy?')){e.preventDefault();return;}setItem(null);setSaved('');void refresh();};window.addEventListener('ke:open-personal-cards',back);return()=>window.removeEventListener('ke:open-personal-cards',back);},[dirty,busy]);
 function show(next:PersonalCard){setItem(next);current.current=next;setSaved(JSON.stringify(next.snapshot));}
 async function open(id:string){setBusy(true);setError('');try{show({id,revision:0,sourceId:id,snapshot:await request<PersonalCard['snapshot']>('public-cards/'+id)});}catch(e){setError((e as Error).message);}finally{setBusy(false);}}
 function change(update:(next:PersonalCard)=>void){if(!current.current||busy)return;const next=structuredClone(current.current);update(next);current.current=next;setItem(next);}
 function value(id:string,value:boolean|string){change(next=>{next.snapshot.card.document.values[id]=value;});}
 async function print(){if(!root.current||busy)return;setBusy(true);setError('');try{await printCharacterCard(root.current,card!.document.name);}catch(e){setError((e as Error).message);}finally{setBusy(false);}}
 async function pdf(){if(!root.current||busy)return;setBusy(true);setError('');try{const {exportCharacterPdf}=await import('./export-character-pdf');await exportCharacterPdf(root.current,card!);}catch(e){setError((e as Error).message);}finally{setBusy(false);}}
 const components=card?activeSheetComponents(card.template.template,card.document.variantId).filter(c=>c.kind!=='image'):[],talents=components.filter(c=>c.kind==='talent'),others=components.filter(c=>c.kind!=='talent');
 function reveal(id:string){const section=root.current?.querySelector<HTMLElement>('[data-config-id="'+CSS.escape(id)+'"]');if(section){if(section instanceof HTMLDetailsElement)section.open=true;let parent=section.parentElement?.closest('details');while(parent){parent.open=true;parent=parent.parentElement?.closest('details');}section.scrollIntoView({block:'nearest',behavior:'smooth'});}}
 return <section ref={root} className="ks-sheet kc-editor kc-client" aria-label="Moje postacie">
  {!item&&<header className="ks-toolbar"><h2>Moje postacie</h2></header>}
  {error&&<p className="ks-error" role="alert">{error}</p>}
  {!item?<><p>Wybierz kartę, aby ją przejrzeć, wypełnić lub wydrukować.</p>{!catalogue.length?<p>{busy?'Wczytywanie…':'Nie udostępniono jeszcze kart postaci.'}</p>:<div className="kc-library">{catalogue.map(c=><button className="kc-card" aria-label={c.name} disabled={busy} key={c.id} onClick={()=>void open(c.id)}><div className="kc-icon kc-icon-empty">{c.iconId?<PrivateSheetImage id={c.iconId}/>: '▤'}</div><strong>{c.name}</strong><small>{c.description}</small></button>)}</div>}</>:card&&<AspectStyleContext.Provider value={item.snapshot.palette}><div className="kc-client-workspace">
   <aside className="ks-properties kc-client-config" aria-label="Konfiguracja karty">
    <div className="kc-client-actions"><strong>{card.document.name}</strong><button className="ks-primary" disabled={busy} onClick={()=>void print()}>Drukuj</button><button className="ks-primary" disabled={busy} onClick={()=>void pdf()}>PDF</button></div>
    <fieldset disabled={busy}>
    {others.map(c=><details key={c.id} data-config-id={c.id} className="kc-config-section" open><summary>{c.name}</summary><div className="kc-config-content">
     {c.kind==='aspects'?<>{card.document.aspects[c.id]?.length?card.document.aspects[c.id].map(a=><label key={a.fieldId} className="kc-value-check"><input type="checkbox" checked={card.document.values[a.fieldId]===true} onChange={e=>value(a.fieldId,e.target.checked)}/>{a.text}</label>):<p>Brak aspektów.</p>}</>:(c.kind==='heat'||c.kind==='aspectUses')?<div className="kc-client-checks">{c.fieldIds?.map((id,i)=><label className="kc-value-check" key={id}><input type="checkbox" checked={card.document.values[id]===true} onChange={e=>value(id,e.target.checked)}/>{c.kind==='heat'?'Żar':'Użycie'} {i+1}</label>)}</div>:c.kind==='text'?<input aria-label={c.name} value={String(card.document.values[c.fieldId!]??'')} onChange={e=>value(c.fieldId!,e.target.value)}/>:<label className="kc-value-check"><input type="checkbox" checked={card.document.values[c.fieldId!]===true} onChange={e=>value(c.fieldId!,e.target.checked)}/>{c.name}</label>}
    </div></details>)}
    {!!talents.length&&<details className="kc-config-section" open><summary>Talenty</summary><div className="kc-config-content kc-talent-list">{talents.map(c=>{const record=item.snapshot.talentRecords.find(t=>t.id===card.document.talents?.[c.id]);return record?<label key={c.id} data-config-id={c.id} className="kc-value-check"><input type="checkbox" aria-label={record.content.title+' — dostępny'} checked={typeof card.document.values[talentAvailabilityField(c.id)]==='boolean'?card.document.values[talentAvailabilityField(c.id)]===true:!!record.settings.flags.hexMark} onChange={e=>value(talentAvailabilityField(c.id),e.target.checked)}/>{record.content.title}</label>:<p key={c.id}>Puste miejsce na talent</p>;})}</div></details>}
    </fieldset>
   </aside>
   <SheetCardCanvas card={card} selected="" onSelect={reveal} onValue={value} disabled={busy} talentRecords={item.snapshot.talentRecords} palette={item.snapshot.palette} clientView interactiveTalents/>
  </div></AspectStyleContext.Provider>}
 </section>;
}
