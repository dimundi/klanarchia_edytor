import {useEffect,useRef} from 'react';
export type PdfPreparationState={phase:'loading'|'selecting'|'running'|'cancelling'|'cancelled'|'done'|'error';done:number;total:number;detail:string};
export type PdfPreparationCard={id:string;name:string;folderName:string;status:'missing'|'outdated'|'current'|'unpublished'};
const statusLabels={missing:'Nowy — brak PDF',outdated:'Zmieniony — odśwież PDF',current:'PDF aktualny',unpublished:'Nieudostępniona'};
export default function PdfPreparationDialog({state,cards=[],selected=[],onSelectionChange,onPrepare,onCancel,onClose}:{state:PdfPreparationState;cards?:PdfPreparationCard[];selected?:string[];onSelectionChange:(ids:string[])=>void;onPrepare:()=>void;onCancel:()=>void;onClose:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null),all=useRef<HTMLInputElement>(null),selecting=state.phase==='selecting',running=['loading','running','cancelling'].includes(state.phase);
 const eligible=cards.filter(c=>c.status!=='unpublished'),chosen=new Set(selected),allChecked=eligible.length>0&&eligible.every(c=>chosen.has(c.id));
 useEffect(()=>{if(!dialog.current?.open)dialog.current?.showModal();},[]);
 useEffect(()=>{if(all.current)all.current.indeterminate=selected.length>0&&!allChecked;},[selected,allChecked]);
 const title=selecting?'Wybierz karty do przygotowania':state.phase==='done'?'PDF-y gotowe':state.phase==='cancelled'?'Przygotowywanie anulowane':state.phase==='error'?'Nie udało się przygotować PDF-ów':'Przygotowywanie PDF-ów';
 return <dialog ref={dialog} className={'ks-name-dialog kc-pdf-progress'+(selecting?' kc-pdf-selection':'')} aria-labelledby="kc-pdf-progress-title" onCancel={e=>{e.preventDefault();if(running)onCancel();else onClose();}}>
  <h3 id="kc-pdf-progress-title">{title}</h3>
  {selecting?<>
   <p>Wybierz karty, dla których przygotować PDF. Zaznaczono domyślnie brakujące i nieaktualne pliki.</p>
   <label className="kc-value-check kc-pdf-select-all"><input ref={all} type="checkbox" checked={allChecked} disabled={!eligible.length} onChange={e=>onSelectionChange(e.target.checked?eligible.map(c=>c.id):[])}/>Zaznacz wszystkie</label>
   <div className="kc-pdf-card-list">{cards.map(c=><label key={c.id} className={'kc-pdf-card-row'+(c.status==='unpublished'?' is-disabled':'')}><input type="checkbox" aria-label={'Przygotuj PDF: '+c.name} disabled={c.status==='unpublished'} checked={chosen.has(c.id)} onChange={e=>onSelectionChange(e.target.checked?[...selected,c.id]:selected.filter(id=>id!==c.id))}/><span><strong>{c.name}</strong><small>{c.folderName}</small></span><span className={'kc-pdf-status is-'+c.status}>{statusLabels[c.status]}</span></label>)}{!cards.length&&<p>Brak kart w tym katalogu.</p>}</div>
   {cards.some(c=>c.status==='unpublished')&&<small>Nieudostępnione karty pomijamy. Udostępnij kartę, aby przygotować jej plik do pobrania.</small>}
   <div className="ks-actions"><button onClick={onClose}>Anuluj</button><button className="ks-primary" disabled={!selected.length} onClick={onPrepare}>Przygotuj wybrane ({selected.length})</button></div>
  </>:<>
   <div className="kc-pdf-progress-detail" role={state.phase==='error'?'alert':'status'} aria-live="polite">{running&&<span className="kc-gift-spinner" aria-hidden="true"/>}<p>{state.detail}</p></div>
   <progress aria-label="Postęp przygotowywania PDF-ów" max={Math.max(state.total,1)} value={state.phase==='loading'?undefined:state.done}/>
   {state.total>0&&<p className="kc-pdf-progress-count">{state.done} / {state.total}</p>}
   <div className="ks-actions">{running?<button disabled={state.phase==='cancelling'} onClick={onCancel}>{state.phase==='cancelling'?'Anulowanie…':'Anuluj przygotowywanie'}</button>:<button className="ks-primary" onClick={onClose}>Zamknij</button>}</div>
  </>}
 </dialog>;
}
