import DarkGiftFields from './DarkGiftFields';
import TraitFields from './TraitFields';
import {SheetTextControl} from './SheetText';
import {isCheckboxTrack,isNumberField,isTextField,checkboxLabel} from './sheet-template-model';
import CardFolderBrowser from './CardFolderBrowser';
import type {CardFolder,PublicCard,CardSnapshot} from './card-catalogue';
import {ResourceInput} from './SheetResources';
import ClientLanguages from './ClientLanguages';
import {activeSheetComponents} from './sheet-template-model';
import {talentAvailabilityField} from './talent-availability';
import {useEffect,useRef,useState} from 'react';
import {printCharacterCard} from './print-character-card';
import {request,downloadEditorFile} from './editor-api';
import SheetCardCanvas from './SheetCardCanvas';
import {AspectStyleContext} from './AspectFlow';
import './sheet-template.css';
import './sheet-card.css';

type PersonalCard={id:string;revision:number;sourceId:string;snapshot:CardSnapshot};
async function list<T>(path:string){const items:T[]=[];for(let page=1;;page++){const r=await request<{items:T[];hasMore:boolean}>(path+'?page='+page);items.push(...r.items);if(!r.hasMore)return items;}}
export default function PersonalCards({active}:{active:boolean}){
 const [folders,setFolders]=useState<CardFolder[]>([]),[folderId,setFolderId]=useState<string|null>(null);
 const [catalogue,setCatalogue]=useState<PublicCard[]>([]),[item,setItem]=useState<PersonalCard|null>(null),[saved,setSaved]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const root=useRef<HTMLElement>(null),current=useRef(item);current.current=item;
 const [selected,setSelected]=useState(''),[showGiftSlots,setShowGiftSlots]=useState(false),[loadingGiftId,setLoadingGiftId]=useState<string|null>(null);
 const dirty=!!item&&JSON.stringify(item.snapshot)!==saved,card=item?.snapshot.card;
 async function refresh(){setBusy(true);setError('');try{const [cards,folders]=await Promise.all([list<PublicCard>('public-cards'),request<{items:CardFolder[]}>('card-folders')]);setCatalogue(cards);setFolders(folders.items);}catch(e){setError((e as Error).message);}finally{setBusy(false);}}
 useEffect(()=>{if(active&&!item)void refresh();},[active]);
 useEffect(()=>{const warn=(e:BeforeUnloadEvent)=>{if(dirty){e.preventDefault();e.returnValue='';}};window.addEventListener('beforeunload',warn);return()=>window.removeEventListener('beforeunload',warn);},[dirty]);
 useEffect(()=>{const back=(e:Event)=>{if(busy||dirty&&!window.confirm('Porzucić niezapisane zmiany i wrócić do listy?')){e.preventDefault();return;}setItem(null);setSaved('');setFolderId(null);void refresh();};window.addEventListener('ke:open-card-catalogue',back);return()=>window.removeEventListener('ke:open-card-catalogue',back);},[dirty,busy]);
 function show(next:PersonalCard){setSelected('');setShowGiftSlots(false);setItem(next);current.current=next;setSaved(JSON.stringify(next.snapshot));}
 async function open(id:string){setBusy(true);setError('');try{show({id,revision:0,sourceId:id,snapshot:await request<PersonalCard['snapshot']>('public-cards/'+id)});}catch(e){setError((e as Error).message);}finally{setBusy(false);}}
 function change(update:(next:PersonalCard)=>void){if(!current.current||busy)return;const next=structuredClone(current.current);update(next);current.current=next;setItem(next);}
 function value(id:string,value:boolean|string){change(next=>{next.snapshot.card.document.values[id]=value;});}
 async function download(path:string,name:string){if(busy)return;setBusy(true);setError('');try{await downloadEditorFile(path,name);}catch(e){setError((e as Error).message);}finally{setBusy(false);}}
 function backToFolder(){if(busy||dirty&&!window.confirm('Porzucić zmiany i wrócić do katalogu?'))return;setItem(null);setSaved('');void refresh();}
 async function print(){if(!root.current||busy)return;setBusy(true);setError('');try{await printCharacterCard(root.current,card!.document.name);}catch(e){setError((e as Error).message);}finally{setBusy(false);}}
 async function pdf(){if(!root.current||busy)return;setBusy(true);setError('');try{const {exportCharacterPdf}=await import('./export-character-pdf');await exportCharacterPdf(root.current,card!);}catch(e){setError((e as Error).message);}finally{setBusy(false);}}
 const components=card?activeSheetComponents(card.template.template,card.document.variantId).filter(c=>c.kind!=='image'&&c.kind!=='staticText'):[],talents=components.filter(c=>c.kind==='talent'),traits=components.filter(c=>c.kind==='trait'),others=components.filter(c=>c.kind!=='talent'&&c.kind!=='darkGift'&&c.kind!=='trait'),darkGifts=components.filter(c=>c.kind==='darkGift');
 function reveal(id:string){setSelected(id);const section=root.current?.querySelector<HTMLElement>('[data-config-id="'+CSS.escape(id)+'"]');if(section){if(section instanceof HTMLDetailsElement)section.open=true;let parent=section.parentElement?.closest('details');while(parent){parent.open=true;parent=parent.parentElement?.closest('details');}section.scrollIntoView({block:'nearest',behavior:'smooth'});if(darkGifts.some(c=>c.id===id))section.querySelector<HTMLSelectElement>('select')?.focus({preventScroll:true});if(traits.some(c=>c.id===id)){const input=section.querySelector<HTMLInputElement>('input');input?.focus({preventScroll:true});input?.select();}}}
 return <section ref={root} className="ks-sheet kc-editor kc-client" aria-label="Karty postaci">
  {error&&<p className="ks-error" role="alert">{error}</p>}
  {!item?<CardFolderBrowser folders={folders} cards={catalogue} folderId={folderId} onFolder={setFolderId} onOpen={id=>void open(id)} onDownload={(path,name)=>void download(path,name)} busy={busy}/>:card&&<AspectStyleContext.Provider value={item.snapshot.palette}><div className="kc-client-workspace">
   <aside className="ks-properties kc-client-config" aria-label="Konfiguracja karty">
    <div className="kc-client-actions"><button onClick={backToFolder} disabled={busy} aria-label="Wróć do katalogu">Wróć</button><strong>{card.document.name}</strong><button className="ks-primary" disabled={busy} onClick={()=>void print()}>Drukuj</button><button className="ks-primary" disabled={busy} onClick={()=>void pdf()}>PDF</button></div>
    <fieldset disabled={busy}>
    <TraitFields components={traits} values={card.document.values} disabled={busy} onValue={value}/>
    {others.map(c=><details key={c.id} data-config-id={c.id} className="kc-config-section"><summary>{c.name}</summary><div className="kc-config-content">
     {c.kind==='languages'?<ClientLanguages items={card.document.languages?.[c.id]??[]} options={item.snapshot.languageOptions??[]} values={card.document.values} disabled={busy} onToggle={value} onShort={(id,short)=>change(next=>{const doc=next.snapshot.card.document;doc.languages={...doc.languages,[c.id]:(doc.languages?.[c.id]??[]).map(a=>a.fieldId===id?{...a,short}:a)};})} onAdd={entry=>change(next=>{const doc=next.snapshot.card.document,entries=doc.languages?.[c.id]??[];if(entries.some(a=>entry.recordId>0&&a.recordId===entry.recordId||a.text.trim().toLocaleLowerCase('pl')===entry.text.trim().toLocaleLowerCase('pl')))return;const fieldId=entry.custom?crypto.randomUUID():c.fieldId+'_'+entry.recordId;doc.languages={...doc.languages,[c.id]:[...entries,{...entry,fieldId}]};doc.values[fieldId]=true;})}/>:c.kind==='aspects'?<>{card.document.aspects[c.id]?.length?card.document.aspects[c.id].map(a=><label key={a.fieldId} className="kc-value-check"><input type="checkbox" checked={card.document.values[a.fieldId]===true} onChange={e=>value(a.fieldId,e.target.checked)}/>{a.text}</label>):<p>Brak pozycji.</p>}</>:isCheckboxTrack(c.kind)?<div className="kc-client-checks">{c.fieldIds?.map((id,i)=><label className="kc-value-check" key={id}><input type="checkbox" checked={card.document.values[id]===true} onChange={e=>value(id,e.target.checked)}/>{checkboxLabel(c,i)}</label>)}</div>:isNumberField(c.kind)?<ResourceInput min={c.kind==='trait'?1:0} max={c.kind==='advantageTokens'?3:9} name={c.name} value={card.document.values[c.fieldId!]??(c.kind==='advantageTokens'?'0':'')} disabled={busy} onChange={v=>value(c.fieldId!,v)}/>:isTextField(c.kind)?<SheetTextControl component={c} value={String(card.document.values[c.fieldId!]??'')} onChange={v=>value(c.fieldId!,v)}/>:<label className="kc-value-check"><input type="checkbox" checked={card.document.values[c.fieldId!]===true} onChange={e=>value(c.fieldId!,e.target.checked)}/>{c.name}</label>}
    </div></details>)}
    {!!talents.length&&<details className="kc-config-section"><summary>Talenty</summary><div className="kc-config-content kc-talent-list">{talents.map(c=>{const record=item.snapshot.talentRecords.find(t=>t.id===card.document.talents?.[c.id]);return record?<label key={c.id} data-config-id={c.id} className="kc-value-check"><input type="checkbox" aria-label={(record.content.title||'Pusty talent')+' — dostępny'} checked={typeof card.document.values[talentAvailabilityField(c.id)]==='boolean'?card.document.values[talentAvailabilityField(c.id)]===true:!!record.settings.flags.hexMark} onChange={e=>value(talentAvailabilityField(c.id),e.target.checked)}/>{record.content.title||'Pusty talent'}</label>:<p key={c.id}>Puste miejsce na talent</p>;})}</div></details>}
    <DarkGiftFields key={card.id} onLoadingChange={setLoadingGiftId} activeId={selected} onActiveChange={setSelected} onOpenChange={setShowGiftSlots} components={darkGifts} records={item.snapshot.talentRecords} talents={card.document.talents} values={card.document.values} language={card.document.language} disabled={busy} onValue={value} onChoose={(id,record)=>change(next=>{const doc=next.snapshot.card.document;delete doc.values[talentAvailabilityField(id)];if(record){doc.talents[id]=record.id;next.snapshot.talentRecords=[...next.snapshot.talentRecords.filter(r=>r.id!==record.id),record];}else{delete doc.talents[id];next.snapshot.talentRecords=next.snapshot.talentRecords.filter(r=>Object.values(doc.talents).includes(r.id));}})}/>
    </fieldset>
   </aside>
   <SheetCardCanvas card={card} loadingDarkGiftId={loadingGiftId} showDarkGiftSlots={showGiftSlots} selected={selected} onSelect={reveal} onValue={value} disabled={busy} talentRecords={item.snapshot.talentRecords} palette={item.snapshot.palette} clientView interactiveTalents/>
  </div></AspectStyleContext.Provider>}
 </section>;
}
