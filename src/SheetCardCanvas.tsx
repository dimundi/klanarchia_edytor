import {talentAvailabilityField} from './talent-availability';
import TemplateThumbnail from './TemplateThumbnail';
import {talentPreviewTemplate} from './talent-preview';
import {parseTemplate} from './talent-template-model';
import type {TalentRecord} from './talent-api';
import type {Annotation,Colour} from './styles-colors-model';
import {useEffect,useRef,useState} from 'react';
import AspectFlow from './AspectFlow';
import PrivateSheetImage from './PrivateSheetImage';
import {componentParts,pageWidth,pageHeight,componentNames,type SheetComponent} from './sheet-template-model';
import type {SheetCard} from './sheet-card-model';

export default function SheetCardCanvas({card,selected,onSelect,onValue,disabled,talentRecords,palette,clientView=false,interactiveTalents=false}:{clientView?:boolean;interactiveTalents?:boolean;talentRecords:TalentRecord[];palette:{colours:Colour[];annotations:Annotation[]};card:SheetCard;selected:string;onSelect:(id:string)=>void;onValue:(id:string,value:boolean|string)=>void;disabled:boolean}){
 const stage=useRef<HTMLDivElement>(null),[fit,setFit]=useState(.7),[zoom,setZoom]=useState<number|null>(null),scale=zoom??fit;
 useEffect(()=>{const node=stage.current;if(!node)return;const observer=new ResizeObserver(()=>setFit(Math.max(.15,Math.min(clientView?2:1,(node.clientWidth-(clientView?0:48))/pageWidth,...(clientView?[]:[(node.clientHeight-48)/pageHeight])))));observer.observe(node);return()=>observer.disconnect();},[clientView]);
 const values=card.document.values;
 function content(c:SheetComponent,part?:number){
  if(c.kind==='talent'){
   const record=talentRecords.find(t=>t.id===card.document.talents?.[c.id]);
   if(record)return <TemplateThumbnail box={{x:0,y:0,width:c.width*scale,height:c.height*scale}} template={talentPreviewTemplate(parseTemplate(record.template.template),record.settings,record.content)} language={card.document.language} colours={palette.colours} annotations={palette.annotations} content={{...record.content,title:record.content.title+(record.settings.action?(card.document.language==='pl'?' (akcja)':' (action)'):'')}} useCount={record.settings.usage==='mission-one'?1:3} versionCode={record.versionCode} available={typeof values[talentAvailabilityField(c.id)]==='boolean'?values[talentAvailabilityField(c.id)]===true:!!record.settings.flags.hexMark} onAvailabilityToggle={interactiveTalents&&!disabled?()=>{const field=talentAvailabilityField(c.id);onValue(field,!(typeof values[field]==='boolean'?values[field]:record.settings.flags.hexMark));}:undefined}/>;
   return <div className="ks-placeholder">{card.document.talents?.[c.id]?'Wczytywanie talentu…':'Puste miejsce na talent.'}</div>;
  }
  if(c.kind==='image')return <PrivateSheetImage id={c.imageId!}/>;
  if(c.kind==='aspects')return <AspectFlow component={{...c,aspectItems:card.document.aspects[c.id]??[]}} preview={false} values={values} onToggle={disabled?undefined:id=>{onSelect(c.id);onValue(id,values[id]!==true);}}/>;
  if(c.kind==='text')return <input className="ks-card-text" aria-label={c.name} value={String(values[c.fieldId!]??'')} disabled={disabled} onFocus={()=>onSelect(c.id)} onChange={e=>onValue(c.fieldId!,e.target.value)}/>;
  if(['heat','checkbox','aspect','language'].includes(c.kind)){const field=c.kind==='heat'?c.fieldIds![part??0]:c.fieldId!;const checked=values[field]===true;return <button data-pdf-field={field} data-pdf-checked={checked} className="ks-card-check" role="checkbox" aria-label={c.name+(part===undefined?'':' '+(part+1))} aria-checked={checked} disabled={disabled} onClick={e=>{e.stopPropagation();onSelect(c.id);onValue(field,!checked);}}><svg viewBox="0 0 14 14" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true"><rect x=".5" y=".5" width="13" height="13" fill="#fff" stroke="#000"/>{<path visibility={checked?undefined:'hidden'} data-pdf-checkbox-mark="true" d="m3 7 3 3 5-7" stroke="#000" strokeWidth="1.5" fill="none"/>}</svg></button>;}
  return <div className="ks-placeholder">{componentNames[c.kind]}</div>;
 }
 return <div className={'ks-canvas'+(clientView?' kc-client-preview':'')}><div className="ks-zoom"><button disabled={disabled} aria-label="Pomniejsz kartę" onClick={()=>setZoom(Math.max(.15,scale-.1))}>−</button><span>{Math.round(scale*100)}%</span><button disabled={disabled} aria-label="Powiększ kartę" onClick={()=>setZoom(Math.min(2,scale+.1))}>+</button><button disabled={disabled} aria-pressed={zoom===null} onClick={()=>setZoom(null)}>Cała strona</button></div><div className="ks-stage" ref={stage}><div className="ks-paper ks-card-paper" style={{width:pageWidth*scale,height:pageHeight*scale}}>
  {card.template.template.layers.filter(layer=>layer.visible).flatMap(layer=>card.template.template.components.filter(c=>c.layerId===layer.id&&c.visible).flatMap(c=>componentParts(c))).map(({component:c,heatIndex})=><div data-component-id={c.id} data-component-field={c.fieldId} data-component-kind={c.kind} key={c.id+'-'+heatIndex} className={'ks-card-component'+(c.id===selected&&c.kind!=='image'?' ks-card-component-selected':'')} style={{position:'absolute',left:c.x*scale,top:c.y*scale,width:c.width*scale,height:c.height*scale,opacity:c.opacity}} onClick={()=>onSelect(c.id)}>{content(c,heatIndex)}</div>)}
 </div></div></div>;
}
