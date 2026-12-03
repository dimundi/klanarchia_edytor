import {useEffect,useRef,useState} from 'react';

export default function TalentLayoutDialog({remaining,onAdd,onClose,darkGifts=false}:{darkGifts?:boolean;remaining:number;onAdd:(count:number,rows:number,columns:number)=>void;onClose:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null);
 const [single,setSingle]=useState(remaining===1);
 const [count,setCount]=useState(String(Math.min(darkGifts?4:9,remaining))),[rows,setRows]=useState(darkGifts?'2':'3'),[columns,setColumns]=useState(darkGifts?'2':'3');
 useEffect(()=>{dialog.current?.showModal();},[]);
 const n=single?1:Number(count),one=n===1,r=one?1:Number(rows),c=one?1:Number(columns);
 const integers=[n,r,c].every(v=>Number.isInteger(v)&&v>0&&v<=500);
 const error=!integers?'Podaj dodatnie liczby całkowite.':n>remaining?'Przekroczono limit 500 komponentów szablonu.':r*c<n?'Za mało miejsc w układzie. Zwiększ liczbę wierszy lub kolumn.':(Math.min(n,c)-1)*185.67>1900||(Math.ceil(n/c)-1)*101.76>1900?'Układ ma zbyt wiele wierszy lub kolumn.':'';
 return <dialog ref={dialog} className="ks-name-dialog" aria-labelledby="ks-talent-layout-title" onCancel={onClose}><form onSubmit={e=>{e.preventDefault();if(!error)onAdd(n,r,c);}}>
  <h3 id="ks-talent-layout-title">{darkGifts?'Dodaj miejsca na Dary Ciemności':'Dodaj miejsca na talenty'}</h3>
  <fieldset className="ks-talent-mode"><label><input type="radio" name="talent-mode" checked={!single} onChange={()=>setSingle(false)}/>Układ talentów</label><label><input type="radio" name="talent-mode" checked={single} onChange={()=>setSingle(true)}/>Pojedynczy talent</label></fieldset>
  {!single&&<label>Liczba miejsc na talenty<input autoFocus required type="number" min="1" max={remaining} step="1" value={count} onChange={e=>setCount(e.target.value)}/></label>}
  {!one&&<div className="ks-talent-layout-fields"><label>Wiersze<input required type="number" min="1" max="500" step="1" value={rows} onChange={e=>setRows(e.target.value)}/></label><label>Kolumny<input required type="number" min="1" max="500" step="1" value={columns} onChange={e=>setColumns(e.target.value)}/></label></div>}
  {!one&&!error&&<><p>Utworzymy {n} miejsc na talenty w układzie {c} kolumn × {r} wierszy.{r*c>n?' Pozostałe miejsca pozostaną wolne.':''}</p>{r*c<=60&&<div className="ks-talent-layout-preview" role="img" aria-label={n+' miejsc na talenty, '+(r*c-n)+' wolnych miejsc'} style={{gridTemplateColumns:'repeat('+c+',minmax(0,1fr))'}}>{Array.from({length:r*c},(_,index)=><span key={index} className={index<n?'is-filled':'is-empty'} aria-hidden="true">{index<n?index+1:'—'}</span>)}</div>}</>}
  {error&&<p className="ks-error" role="alert">{error}</p>}
  <div className="ks-actions"><button type="button" onClick={onClose}>Anuluj</button><button type="submit" className="ks-primary" disabled={!!error}>Dodaj</button></div>
 </form></dialog>;
}
