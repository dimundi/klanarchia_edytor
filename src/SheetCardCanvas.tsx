import {cardNameText} from './SheetCardName';
import {withCardFontSize} from './sheet-card-text-style';
const threatFill=new URL('./assets/ikona-grozba-fill.svg',import.meta.url).href;
import SheetCardFooter from './SheetCardFooter';
import {SheetTextInput,SheetTextValue} from './SheetText';
import {activeSheetComponents,isTalentSlot,checkboxLabel,isCheckboxTrack,isNumberField,isTextField} from './sheet-template-model';
import SheetNumberValue from './SheetNumberValue';
import SheetNumberInput from './SheetNumberInput';
import {createPortal} from 'react-dom';
import {matchesSheetVariant} from './sheet-template-model';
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

export default function SheetCardCanvas({card,selected,onSelect,onValue,disabled,talentRecords,palette,clientView=false,mobileFit=false,inlineNumbers=false,interactiveTalents=false,onRequestTalentChange,zoomTarget,initialZoom,showDarkGiftSlots=false,loadingDarkGiftId=null}:{onRequestTalentChange?:(id:string)=>void;loadingDarkGiftId?:string|null;showDarkGiftSlots?:boolean;initialZoom?:number;zoomTarget?:HTMLElement|null;clientView?:boolean;mobileFit?:boolean;inlineNumbers?:boolean;interactiveTalents?:boolean;talentRecords:TalentRecord[];palette:{colours:Colour[];annotations:Annotation[]};card:SheetCard;selected:string;onSelect:(id:string)=>void;onValue:(id:string,value:boolean|string)=>void;disabled:boolean}){
 const stage=useRef<HTMLDivElement>(null),[fit,setFit]=useState(.7),[zoom,setZoom]=useState<number|null>(initialZoom??(mobileFit&&window.matchMedia('(max-width:650px)').matches?null:clientView?2:null)),scale=zoom??fit;
 function fitPage(){const node=stage.current;if(!node)return;if(mobileFit&&window.matchMedia('(max-width:650px)').matches&&node.contains(document.activeElement)&&document.activeElement?.matches('input,textarea'))return;const inset=clientView?0:48;const height=clientView?window.innerHeight-Math.max(0,node.getBoundingClientRect().top)-16:node.clientHeight;setFit(Math.max(.01,Math.min(3,(node.clientWidth-inset)/pageWidth,(height-inset)/pageHeight)));}
 useEffect(()=>{const node=stage.current;if(!node)return;const observer=new ResizeObserver(fitPage);observer.observe(node);window.addEventListener('resize',fitPage);return()=>{observer.disconnect();window.removeEventListener('resize',fitPage);};},[clientView,mobileFit]);
 useEffect(()=>{if(!mobileFit)return;const media=window.matchMedia('(max-width:650px)'),changed=()=>{setZoom(media.matches?null:(initialZoom??2));fitPage();};media.addEventListener('change',changed);return()=>media.removeEventListener('change',changed);},[mobileFit,initialZoom]);
 const [renderLoading,setRenderLoading]=useState<string[]>([]);
 useEffect(()=>{const host=stage.current;if(!host)return;const refresh=()=>{const ids=[...host.querySelectorAll<HTMLElement>('[data-component-kind="darkGift"]')].filter(e=>e.querySelector('svg [role="status"],svg [data-text-status="loading"]')).map(e=>e.dataset.componentId!);setRenderLoading(old=>old.join('|')===ids.join('|')?old:ids);};const observer=new MutationObserver(refresh);observer.observe(host,{childList:true,subtree:true,attributes:true,attributeFilter:['role','data-text-status']});refresh();return()=>observer.disconnect();},[card.id]);
 const values=card.document.values;
 const giftSlots=activeSheetComponents(card.template.template,card.document.variantId).filter(c=>c.kind==='darkGift');
 const giftNumber=(id:string)=>giftSlots.findIndex(c=>c.id===id)+1;
 function content(original:SheetComponent,part?:number){const c=withCardFontSize(original,card.document);
  if(isTalentSlot(c.kind)){
   const record=talentRecords.find(t=>t.id===card.document.talents?.[c.id]);
   if(record)return <><TemplateThumbnail box={{x:0,y:0,width:c.width*scale,height:c.height*scale}} template={talentPreviewTemplate(parseTemplate(record.template.template),record.settings,record.content,card.template.template.talentColourId)} language={card.document.language} colours={palette.colours} annotations={palette.annotations} content={{...record.content,title:record.content.title+(record.settings.action?(card.document.language==='pl'?' (akcja)':' (action)'):'')}} useCount={record.settings.usage==='mission-one'?1:3} versionCode={record.versionCode} available={typeof values[talentAvailabilityField(c.id)]==='boolean'?values[talentAvailabilityField(c.id)]===true:!!record.settings.flags.hexMark} onAvailabilityToggle={interactiveTalents&&!disabled?()=>{const field=talentAvailabilityField(c.id);onValue(field,!(typeof values[field]==='boolean'?values[field]:record.settings.flags.hexMark));}:undefined}/></>;
   if(c.kind==='darkGift'&&!card.document.talents?.[c.id])return showDarkGiftSlots?<button type="button" data-editor-only="true" className="kc-gift-placeholder" aria-label={'Wybierz miejsce daru '+giftNumber(c.id)} disabled={disabled} onClick={e=>{e.stopPropagation();onSelect(c.id);}}>Dar Ciemności {giftNumber(c.id)}</button>:null;
   return <div className="ks-placeholder">{card.document.talents?.[c.id]?'Wczytywanie talentu…':'Puste miejsce na talent.'}</div>;
  }
  if(isNumberField(c.kind)&&inlineNumbers)return <SheetNumberInput component={c} colours={palette.colours} scale={scale} disabled={disabled} value={String(values[c.fieldId!]??(c.kind==='advantageTokens'?'0':''))} onFocus={()=>onSelect(c.id)} onChange={v=>onValue(c.fieldId!,v)}/>;
  if(isNumberField(c.kind))return <SheetNumberValue component={c} colours={palette.colours} value={String(values[c.fieldId!]??'')}/>;
  if(c.kind==='image')return <PrivateSheetImage id={c.imageId!}/>;
  if(c.kind==='aspects'||c.kind==='languages')return <AspectFlow component={{...c,aspectItems:((c.kind==='languages'?card.document.languages??{}:card.document.aspects)[c.id]??[]).filter(item=>c.kind!=='languages'||values[item.fieldId]!==false)}} preview={false} values={values} onToggle={disabled||c.kind==='languages'?undefined:id=>{onSelect(c.id);onValue(id,values[id]!==true);}}/>;
  if(c.kind==='staticText')return <SheetTextValue component={c} value={c.text??''}/>;
  if(c.kind==='cardName')return <SheetTextValue component={c} value={cardNameText(c,values[c.fieldId!])}/>;
  if(isTextField(c.kind))return <SheetTextInput component={c} value={String(values[c.fieldId!]??'')} scale={scale} disabled={disabled} onFocus={()=>onSelect(c.id)} onChange={value=>onValue(c.fieldId!,value)}/>;
  if(isCheckboxTrack(c.kind)||['checkbox','aspect','language'].includes(c.kind)){const field=isCheckboxTrack(c.kind)?c.fieldIds![part??0]:c.fieldId!;const checked=values[field]===true,hasFrame=c.kind==='aspect';return <button data-pdf-field={field} data-pdf-checked={checked} className="ks-card-check" role="checkbox" aria-label={c.kind==='klanarchiaLifestyle'?checkboxLabel(c,part??0):c.name+(part===undefined?'':' '+(part+1))} aria-checked={checked} disabled={disabled} onClick={e=>{e.stopPropagation();onSelect(c.id);onValue(field,!checked);}}><svg viewBox="0 0 14 14" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true"><rect x=".5" y=".5" width="13" height="13" fill={hasFrame?'#fff':'none'} stroke={hasFrame?'#000':'none'}/>{c.kind==='threat'?<image visibility={checked?undefined:'hidden'} data-pdf-checkbox-mark="true" href={threatFill} x="0" y="0" width="14" height="14" preserveAspectRatio="none"/>:<path visibility={checked?undefined:'hidden'} data-pdf-checkbox-mark="true" d="m3 7 3 3 5-7" stroke="#000" strokeWidth="1.5" fill="none"/>}</svg></button>;}
  return <div className="ks-placeholder">{componentNames[c.kind]}</div>;
 }
 const zoomControls=<div className="ks-zoom"><button disabled={disabled} aria-label="Pomniejsz kartę" onClick={()=>setZoom(Math.max(.15,scale-.1))}>−</button><span>{Math.round(scale*100)}%</span><button disabled={disabled} aria-label="Powiększ kartę" onClick={()=>setZoom(Math.min(3,scale+.1))}>+</button><button disabled={disabled} aria-pressed={zoom===null} onClick={()=>{fitPage();setZoom(null);}}>Cała strona</button></div>;
 return <div className={'ks-canvas'+(clientView?' kc-client-preview':'')}>{zoomTarget?createPortal(zoomControls,zoomTarget):zoomControls}<div className="ks-stage" ref={stage}><div className="ks-paper ks-card-paper" style={{width:pageWidth*scale,height:pageHeight*scale}}>
  {card.template.template.layers.filter(layer=>layer.visible).flatMap(layer=>card.template.template.components.filter(c=>c.layerId===layer.id&&c.visible&&matchesSheetVariant(c,card.document.variantId)).flatMap(c=>componentParts(c))).map(({component:c,heatIndex})=><div data-component-id={c.id} data-component-field={c.fieldId} data-component-kind={c.kind} key={c.id+'-'+heatIndex} className={'ks-card-component'+(c.id===selected&&c.kind!=='image'?' ks-card-component-selected':'')} style={{position:'absolute',left:c.x*scale,top:c.y*scale,width:c.width*scale,height:c.height*scale,opacity:c.opacity}} onClick={()=>onSelect(c.id)}>{content(c,heatIndex)}{onRequestTalentChange&&isTalentSlot(c.kind)&&<button type="button" className="kc-preview-change-talent" data-editor-only="true" aria-label={'Zmień talent: '+(talentRecords.find(t=>t.id===card.document.talents?.[c.id])?.content.title||c.name)} disabled={disabled} onClick={e=>{e.stopPropagation();onRequestTalentChange(c.id);}}>Zmień talent</button>}{c.kind==='darkGift'&&(loadingDarkGiftId===c.id||renderLoading.includes(c.id))&&<div className="kc-gift-loading" data-editor-only="true" role="status" aria-live="polite"><span className="kc-gift-spinner" aria-hidden="true"/>Wczytywanie daru…</div>}</div>)}
  <SheetCardFooter updatedAt={card.updatedAt} scale={scale}/>
 </div></div></div>;
}
