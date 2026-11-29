import {useState} from 'react';
import type {Sheet} from './sheet-template-model';

export default function SheetVariantsPanel({sheet,disabled,onChange}:{sheet:Sheet;disabled:boolean;onChange:(patch:Partial<Sheet>)=>void}){
 const [name,setName]=useState('');const variants=sheet.variants??[];
 return <div className="ks-variants-panel"><p>Element wspólny pojawia się na każdej karcie. Pozostałe elementy przypisujesz do jednego wariantu we właściwościach komponentu. Wariant karty wybierzesz w Projektowaniu.</p>
  <fieldset disabled={disabled}>{variants.map(v=><div className="ks-variant-row" key={v.id}><input aria-label={'Nazwa wariantu '+v.name} maxLength={120} value={v.name} onChange={e=>onChange({variants:variants.map(item=>item.id===v.id?{...item,name:e.target.value}:item)})}/><button aria-label={'Usuń wariant '+v.name} onClick={()=>{const count=sheet.components.filter(c=>c.variantId===v.id).length;if(!window.confirm('Usunąć wariant „'+v.name+'”?'+(count?' Przypisane elementy ('+count+') staną się wspólne.':'')))return;onChange({variants:variants.filter(item=>item.id!==v.id),components:sheet.components.map(c=>{if(c.variantId!==v.id)return c;const next={...c};delete next.variantId;return next;})});}}>Usuń</button></div>)}
  <form onSubmit={e=>{e.preventDefault();if(name.trim()&&variants.length<50&&!variants.some(v=>v.name.trim().toLocaleLowerCase()===name.trim().toLocaleLowerCase())){onChange({variants:[...variants,{id:crypto.randomUUID(),name:name.trim()}]});setName('');}}}><label>Nowy wariant<input maxLength={120} value={name} onChange={e=>setName(e.target.value)}/></label><button type="submit" disabled={!name.trim()||variants.length>=50||variants.some(v=>v.name.trim().toLocaleLowerCase()===name.trim().toLocaleLowerCase())}>Dodaj wariant</button></form></fieldset>
 </div>;
}
