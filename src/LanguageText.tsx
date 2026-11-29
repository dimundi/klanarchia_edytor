import {Fragment} from 'react';
import type {AspectFlowItem} from './sheet-template-model';
export function languageDescription(item:{text:string;description?:string;short?:boolean},index:number){const text=item.short?'':item.description?.trim()??'';return index?text.charAt(0).toLocaleLowerCase('pl')+text.slice(1):text;}
export default function LanguageText({items=[]}:{items?:AspectFlowItem[]}){return <>{items.map((item,index)=>{const description=languageDescription(item,index);return <Fragment key={item.fieldId}>{index>0?', ':''}{description&&<>{description} (</>}<em>{item.text}</em>{description?')':''}</Fragment>;})}{items.length>0?'.':''}</>;}
