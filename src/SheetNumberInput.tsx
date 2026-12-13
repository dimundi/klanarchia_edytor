import {numberFieldLimits,validNumberInput} from './sheet-template-model';
﻿import SheetNumberValue from './SheetNumberValue';
import type {SheetComponent} from './sheet-template-model';
import type {Colour} from './styles-colors-model';
export default function SheetNumberInput({component,value,colours,scale,disabled,onFocus,onChange}:{component:SheetComponent;value:string;colours:Colour[];scale:number;disabled:boolean;onFocus:()=>void;onChange:(value:string)=>void}){
 const {max,min}=numberFieldLimits(component.kind);
 const height=component.height*scale;
 const fontSize=Math.max(1,Math.min(height*.75,component.width*scale/(String(max).length*.65)));
 return <div className="ks-number-field" style={{position:'relative',width:'100%',height:'100%'}}>
  <SheetNumberValue component={component} colours={colours} value={component.kind==='advantageTokens'&&value==='0'?'':value} max={max}/>
  <input data-editor-only="true" className="ks-card-number" aria-label={component.name} type="text" inputMode="numeric" pattern={max===10?'(?:[0-9]|10)?':'['+min+'-'+max+']?'} maxLength={String(max).length} value={value} disabled={disabled} style={{fontSize,lineHeight:height+'px'}} onFocus={e=>{onFocus();e.currentTarget.select();}} onClick={e=>e.stopPropagation()} onChange={e=>{const v=e.target.value;if(validNumberInput(v,min,max))onChange(v);}} onBlur={()=>{if(component.kind==='advantageTokens'&&value==='')onChange('0');}}/>
 </div>;
}
