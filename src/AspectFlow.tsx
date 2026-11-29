import {createContext,useContext,useEffect,useMemo,useState} from 'react';
import {loadCardFonts,type CardFonts} from './card-fonts';
import {layoutCardText,atomPositions,type TextRun,type RunStyle} from './card-text-engine';
import {glyphPathData} from './glyph-path';
import {annotationStyle} from './FormattedTalentText';
import type {Annotation,Colour} from './styles-colors-model';
import {polishSpacing} from './polish-typography';
import {defaultAspectFlowStyle,type SheetComponent} from './sheet-template-model';

export const AspectStyleContext=createContext<{annotations:Annotation[];colours:Colour[]}>({annotations:[],colours:[]});

// Wyłącznie podgląd układu — nazwy z przykładu użytkownika, bez zapisu w szablonie.
const previewItems=['odważne serce','zastraszający wygląd','dobrze się czuję w tłumie','naprawdę mocny łeb','niewyparzona gęba','więź ze zwierzętami','natchniony pieśniarz','szelmowski uśmiech','twardy jak skała'].map((text,index)=>({fieldId:'preview-aspect-'+index,text}));

export default function AspectFlow({component:c,preview=true,values={},onToggle}:{component:SheetComponent;preview?:boolean;values?:Record<string,boolean|string>;onToggle?:(fieldId:string)=>void}){
 const items=useMemo(()=>c.aspectItems?.length?c.aspectItems:preview?previewItems:[],[c.aspectItems,preview]);
 const {annotations,colours}=useContext(AspectStyleContext);
 const [fonts,setFonts]=useState<CardFonts>(),[failed,setFailed]=useState(false);
 useEffect(()=>{let alive=true;loadCardFonts().then(value=>{if(alive)setFonts(value);}).catch(()=>{if(alive)setFailed(true);});return()=>{alive=false;};},[]);
 const result=useMemo(()=>{
  if(!fonts)return {};
  try{
   const style=c.aspectStyle??defaultAspectFlowStyle;
   const base:RunStyle={font:'libertine',fontSize:style.fontSize,lineHeight:style.lineHeight/style.fontSize,letterSpacing:0,color:'#000000',bold:false,italic:false};
   const annotation=annotations.find(a=>a.tag==='aspekt'),format=annotation?annotationStyle(annotation,colours):{};
   const textStyle:RunStyle={...base,color:format.color as string||'#000000',background:annotation?format.backgroundColor as string|undefined:'#b1b7c6',bold:Number(format.fontWeight??400)>=600,italic:format.fontStyle==='italic',smallCaps:annotation?.smallCaps,underline:annotation?.underline};
   const runs:TextRun[]=[];
   for(const [index,item] of items.entries()){
    if(index)runs.push({text:' ',style:{...base,letterSpacing:style.gap}});
    runs.push({text:'',icon:'checkbox',fieldId:item.fieldId,style:{...base,background:textStyle.background,fontSize:style.checkboxSize,lineHeight:style.lineHeight/style.checkboxSize}});
    runs.push({text:'\u00a0'+polishSpacing(item.text.trim()),fieldId:item.fieldId,style:textStyle});
   }
   return {layout:layoutCardText(runs,fonts,{width:Math.max(.1,c.width-1),height:c.height},'pl',false)};
  }catch{return {error:true};}
 },[fonts,c.width,c.height,c.aspectStyle,items,annotations,colours]);
 if(!result.layout)return <small role={failed||result.error?'alert':'status'}>{failed||result.error?'Błąd składu aspektów':'Wczytywanie fontu…'}</small>;
 const layout=result.layout,style=c.aspectStyle??defaultAspectFlowStyle;
 const highlightHeight=(lineHeight:number)=>Math.min(style.fontSize,Math.max(.1,lineHeight-1.5));
 return <div className={'ks-aspect-flow'+(onToggle?' ks-aspect-live':'')} data-preview-only={preview&&!c.aspectItems?.length?'true':'false'} data-flow-overflow={layout.overflow?'true':'false'}>
  <svg viewBox={`0 0 ${c.width} ${c.height}`} width="100%" height="100%" preserveAspectRatio="none" overflow="hidden" role={onToggle?'group':undefined} aria-label={items.map(item=>item.text).join(', ')}>
   <title>{layout.overflow?'Tekst się nie mieści — zwiększ obszar lub zmień typografię.':'Aspekty'}</title>
   {layout.lines.map((line,index)=><g key={index} data-flow-line={index} data-line-text={line.text} transform="translate(1 0)">{atomPositions(line.atoms).map(({atom,x,advance},i)=><g key={i}>{atom.style.background&&<rect data-aspect-highlight="true" data-highlight-field={atom.fieldId} x={atom.icon==='checkbox'?x-1:x} y={line.top+(line.height-highlightHeight(line.height))/2} width={Math.max(0,advance+(atom.icon==='checkbox'?1:0))} height={highlightHeight(line.height)} fill={atom.style.background}/>} {atom.icon==='checkbox'?<g role={onToggle?'checkbox':undefined} aria-label={items.find(item=>item.fieldId===atom.fieldId)?.text} aria-checked={onToggle?values[atom.fieldId!]===true:undefined} tabIndex={onToggle?0:undefined} style={{pointerEvents:onToggle?'all':undefined,cursor:onToggle?'pointer':undefined}} onClick={event=>{if(onToggle){event.stopPropagation();onToggle(atom.fieldId!);}}} onKeyDown={event=>{if(onToggle&&(event.key===' '||event.key==='Enter')){event.preventDefault();event.stopPropagation();onToggle(atom.fieldId!);}}}><rect data-aspect-field={atom.fieldId} x={x+.3} y={line.baseline-atom.size+.3} width={Math.max(.1,atom.size-.6)} height={Math.max(.1,atom.size-.6)} fill="#ffffff" stroke="#000000" strokeWidth=".6"/>{<path data-pdf-checkbox-mark="true" visibility={values[atom.fieldId!]===true?undefined:'hidden'} d={`M${x+1} ${line.baseline-atom.size/2}l${atom.size*.25} ${atom.size*.25}l${atom.size*.5} -${atom.size*.55}`} stroke="#000" strokeWidth=".8" fill="none" pointerEvents="none"/>}</g>:<path d={glyphPathData(atom.glyph,x,line.baseline,atom.size)} fill={atom.style.color}/>} {atom.style.underline&&<path d={`M${x} ${line.baseline+atom.size*.1}h${advance}`} stroke={atom.style.color} strokeWidth={Math.max(.25,atom.size*.045)}/>}</g>)}</g>)}
  </svg>
  {layout.overflow&&<small className="ks-aspect-overflow" role="alert">Tekst się nie mieści</small>}
 </div>;
}
