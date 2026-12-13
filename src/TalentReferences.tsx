import {useEffect,useMemo,useState} from 'react';
import {request} from './editor-api';
import {referenceMatches,talentReferences,type TalentReferenceEntry} from './talent-references';

export default function TalentReferences({text,language,onChange}:{text:string;language:'pl'|'en';onChange:(text:string)=>void}){
 const pl=language==='pl',references=useMemo(()=>talentReferences(text),[text]),needed=references.length>0;
 const [entries,setEntries]=useState<TalentReferenceEntry[]|null>(null),[error,setError]=useState(false),[retry,setRetry]=useState(0);
 useEffect(()=>{if(!needed)return;let alive=true;setEntries(null);setError(false);request<{items:TalentReferenceEntry[]}>('talents/selection-index?language='+language).then(result=>{if(alive)setEntries(result.items);}).catch(()=>{if(alive)setError(true);});return()=>{alive=false;};},[needed,language,retry]);
 if(!needed)return null;
 return <section className="ke-talent-references" aria-label={pl?'Odwołania do talentów':'Talent references'}><h5>{pl?'Odwołania do talentów':'Talent references'}</h5>{error?<p role="alert">{pl?'Nie udało się sprawdzić nazw talentów.':'Could not check talent names.'} <button type="button" onClick={()=>setRetry(n=>n+1)}>{pl?'Ponów':'Retry'}</button></p>:!entries?<p role="status">{pl?'Sprawdzanie nazw…':'Checking names…'}</p>:<ul>{references.map((reference,i)=>{const matches=referenceMatches(reference,entries);return <li key={i}><strong>{reference.name}</strong>: {!matches.length?<span role="status">{reference.id?(pl?'Powiązany talent nie istnieje w bazie.':'Linked talent is missing.'):(pl?'Nie znaleziono talentu o tej nazwie.':'No talent found with this name.')}</span>:reference.id?<span>{pl?'Powiązano':'Linked'} · {matches[0].id}{matches[0].name!==reference.name&&<> · {pl?'Nazwa w bazie':'Current name'}: {matches[0].name}</>}</span>:<>{matches.length>1&&<span>{pl?'Kilka talentów o tej nazwie — wybierz właściwy:':'Several matches — choose one:'} </span>}{matches.map(entry=><button type="button" key={entry.id} onClick={()=>onChange(text.replace(reference.token,`[talent: ${entry.id}|${reference.name}]`))}>{pl?'Powiąż':'Link'} · {entry.id}</button>)}</>}</li>;})}</ul>}</section>;
}
