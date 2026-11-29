import {useEffect,useRef,useState} from 'react';
import {request} from './editor-api';

export type ImportedAspect={id:number;name:string};
const factions=[['soldaci','Soldaci'],['mechanisci','Mechaniści'],['hanza','Hanzyci'],['rytualisci','Rytualiści']];
export default function AspectImportDialog({language,remaining,onAdd,onClose}:{language:'pl'|'en';remaining:number;onAdd:(items:ImportedAspect[])=>void;onClose:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null);
 const [faction,setFaction]=useState(''),[items,setItems]=useState<ImportedAspect[]>([]),[loading,setLoading]=useState(false),[error,setError]=useState('');
 useEffect(()=>{dialog.current?.showModal();},[]);
 useEffect(()=>{let alive=true;setItems([]);setError('');if(!faction){setLoading(false);return;}
  setLoading(true);request<{items:ImportedAspect[]}>('aspects/factions/'+faction+'?language='+language).then(r=>{if(alive)setItems(r.items);}).catch(e=>{if(alive)setError((e as Error).message);}).finally(()=>{if(alive)setLoading(false);});return()=>{alive=false;};
 },[faction,language]);
 const valid=!!faction&&!loading&&!error&&items.length>0&&remaining>0;
 return <dialog ref={dialog} className="ks-name-dialog" aria-labelledby="ks-aspect-import-title" onCancel={onClose}><form onSubmit={e=>{e.preventDefault();if(valid)onAdd(items);}}>
  <h3 id="ks-aspect-import-title">Dodaj aspekty</h3>
  <label>Frakcja<select aria-label="Frakcja" autoFocus required value={faction} onChange={e=>setFaction(e.target.value)}><option value="">Wybierz frakcję</option>{factions.map(([code,name])=><option key={code} value={code}>{name}</option>)}</select></label>
  {loading&&<p role="status">Wczytywanie aspektów…</p>}
  {error&&<p className="ks-error" role="alert">{error}</p>}
  {faction&&!loading&&!error&&(items.length?<><p>Aspekty: {items.length}</p><ul className="ks-aspect-import-list">{items.map(item=><li key={item.id}>{item.name}</li>)}</ul></>:<p>Brak aspektów tej frakcji w wybranym języku.</p>)}
  {remaining<1&&<p className="ks-error" role="alert">Za mało miejsca w limicie 500 komponentów szablonu.</p>}
  <div className="ks-actions"><button type="button" onClick={onClose}>Anuluj</button><button className="ks-primary" type="submit" disabled={!valid}>Dodaj aspekty</button></div>
 </form></dialog>;
}
