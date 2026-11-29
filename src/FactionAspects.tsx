import { useEffect, useState } from 'react';
import { request } from './editor-api';
export type FactionAspect = { id:number; name:string; order:number };
type List={items:FactionAspect[];revision:number};
type Draft=Omit<FactionAspect,'id'> & {id?:number};
export default function FactionAspects({faction,language}:{faction:string;language:'pl'|'en'}){
 const pl=language==='pl';
 const [list,setList]=useState<List|null>(null),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const [name,setName]=useState(''),[editing,setEditing]=useState<number|null>(null);
 const path='aspects/factions/'+faction+'?language='+language;
 const [loadedPath,setLoadedPath]=useState('');
 useEffect(()=>{let alive=true;setList(null);setError('');setName('');setEditing(null);setLoadedPath('');
 request<List>(path).then(value=>{if(alive){setList(value);setLoadedPath(path);}}).catch((e:Error)=>{if(alive)setError(e.message);});
 return()=>{alive=false;};},[path]);
 async function save(items:Draft[]){
  if(!list||busy||loadedPath!==path)return;
  setBusy(true);setError('');
  try{const result=await request<List>(path,'PUT',{items,revision:list.revision});setList(result);setName('');setEditing(null);}
  catch(e){setError((e as Error).message);}finally{setBusy(false);}
 }
 function reorder(index:number,delta:number){
  if(!list)return;const next=[...list.items];[next[index],next[index+delta]]=[next[index+delta],next[index]];void save(next);
 }
 return <div>{error&&<p role="alert">{error}</p>}
 {!list||loadedPath!==path?!error&&<p role="status">{pl?'Wczytywanie…':'Loading…'}</p>:<>
 <form className="ke-aspect-tools" onSubmit={event=>{event.preventDefault();const value=name.trim();if(value)void save(editing===null?[...list.items,{name:value,order:list.items.length+1}]:list.items.map(item=>item.id===editing?{...item,name:value}:item));}}>
 <label>{pl?'Nazwa aspektu':'Aspect name'}<input required maxLength={200} value={name} disabled={busy} onChange={event=>setName(event.target.value)}/></label>
 <button type="submit" disabled={busy||!name.trim()}>{busy?(pl?'Zapisywanie…':'Saving…'):editing===null?(pl?'Dodaj':'Add'):(pl?'Zapisz':'Save')}</button>
 {editing!==null&&<button type="button" disabled={busy} onClick={()=>{setName('');setEditing(null);}}>{pl?'Anuluj':'Cancel'}</button>}
 </form>
 {!list.items.length&&<p>{pl?'Brak aspektów w tym języku.':'No aspects in this language.'}</p>}
 {list.items.map((item,index)=><div className="ke-faction-aspect-row" key={item.id} data-aspect-id={item.id}><span>{index+1}. {item.name}</span>
 <button type="button" aria-label={(pl?'Przesuń wyżej: ':'Move up: ')+item.name} disabled={busy||index===0} onClick={()=>reorder(index,-1)}>↑</button>
 <button type="button" aria-label={(pl?'Przesuń niżej: ':'Move down: ')+item.name} disabled={busy||index===list.items.length-1} onClick={()=>reorder(index,1)}>↓</button>
 <button type="button" disabled={busy} onClick={()=>{setEditing(item.id);setName(item.name);}}>{pl?'Edytuj':'Edit'}</button>
 <button type="button" disabled={busy} onClick={()=>{if(window.confirm((pl?'Usunąć aspekt: ':'Remove aspect: ')+item.name+'?'))void save(list.items.filter(value=>value.id!==item.id));}}>{pl?'Usuń':'Remove'}</button>
 </div>)}</>}
 </div>;
}
