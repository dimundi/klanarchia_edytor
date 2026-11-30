import {canonicalColourId} from './palette';
import {languageDescription} from './LanguageText';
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

// Dane przykładowe z udokumentowanego importu bazy języków, tylko do podglądu składu.
const previewLanguages=[['slang','Wspólna mowa Unii'],['narodnicki','Język Soldatów'],['żargon','Język Mechanistów'],['splendor','Język Hanzytów']].map(([text,description],index)=>({fieldId:'preview-language-'+index,text,description}));

export default function AspectFlow({component:c,preview=true,values={},onToggle}:{component:SheetComponent;preview?:boolean;values?:Record<string,boolean|string>;onToggle?:(fieldId:string)=>void}){
 const items=useMemo(()=>c.aspectItems?.length?c.aspectItems:preview?(c.kind==='languages'?previewLanguages:previewItems):[],[c.aspectItems,c.kind,preview]);
 const {annotations,colours}=useContext(AspectStyleContext);
 const [fonts,setFonts]=useState<CardFonts>(),[failed,setFailed]=useState(false);
 useEffect(()=>{let alive=true;loadCardFonts().then(value=>{if(alive)setFonts(value);}).catch(()=>{if(alive)setFailed(true);});return()=>{alive=false;};},[]);
 const result=useMemo(()=>{
  if(!fonts)return {};
  try{
   const style=c.aspectStyle??defaultAspectFlowStyle;
   const base:RunStyle={font:'libertine',fontSize:style.fontSize,lineHeight:style.lineHeight/style.fontSize,letterSpacing:0,color:'#000000',bold:false,italic:false};
   const annotation=annotations.find(a=>a.tag==='aspekt'),format=annotation?annotationStyle(annotation,colours):{};
   const selectedColour=c.kind==='notableAspects'&&c.textStyle?.colourId?colours.find(colour=>colour.id===canonicalColourId(c.textStyle!.colourId!))?.value:undefined;if(selectedColour)base.color=selectedColour;
   const textStyle:RunStyle={...base,color:selectedColour||format.color as string||'#000000',background:annotation?format.backgroundColor as string|undefined:'#b1b7c6',bold:Number(format.fontWeight??400)>=600,italic:format.fontStyle==='italic',smallCaps:annotation?.smallCaps,underline:annotation?.underline};
   const runs:TextRun[]=[];
   for(const [index,item] of items.entries()){
    if(c.kind==='languages'){const description=languageDescription(item,index);if(index)runs.push({text:', ',style:base});if(description)runs.push({text:polishSpacing(description)+' (',style:base});runs.push({text:polishSpacing(item.text.trim()),style:{...base,italic:true}});if(description)runs.push({text:')',style:base});if(index===items.length-1)runs.push({text:'.',style:base});continue;}
    if(c.kind==='notableAspects'){if(index)runs.push({text:', ',style:base});runs.push({text:polishSpacing(item.text.trim()),style:textStyle});continue;}
    if(index)runs.push({text:' ',style:{...base,letterSpacing:style.gap}});
    runs.push({text:'',icon:'checkbox',fieldId:item.fieldId,style:{...base,background:textStyle.background,fontSize:style.checkboxSize,lineHeight:style.lineHeight/style.checkboxSize}});
    runs.push({text:'\u00a0'+polishSpacing(item.text.trim()),fieldId:item.fieldId,style:textStyle});
   }
   return {layout:layoutCardText(runs,fonts,{width:Math.max(.1,c.width-1),height:c.height,exclude:c.kind==='languages'?c.textExclusion:undefined},'pl',c.kind==='languages')};
  }catch{return {error:true};}
 },[fonts,c.kind,c.width,c.height,c.aspectStyle,c.textExclusion,items,annotations,colours,c.textStyle]);
 if(!result.layout)return <small role={failed||result.error?'alert':'status'}>{failed||result.error?'Błąd składu aspektów':'Wczytywanie fontu…'}</small>;
 const layout=result.layout,style=c.aspectStyle??defaultAspectFlowStyle;
 const highlightHeight=(lineHeight:number)=>Math.min(style.fontSize,Math.max(.1,lineHeight-1.5));
 return <div className={'ks-aspect-flow'+(onToggle?' ks-aspect-live':'')} data-preview-only={preview&&!c.aspectItems?.length?'true':'false'} data-flow-overflow={layout.overflow?'true':'false'}>
  <svg viewBox={`0 0 ${c.width} ${c.height}`} width="100%" height="100%" preserveAspectRatio="none" overflow="hidden" role={onToggle?'group':undefined} aria-label={items.map(item=>item.text).join(', ')}>
   <title>{layout.overflow?'Tekst się nie mieści — zwiększ obszar lub zmień typografię.':c.kind==='languages'?'Języki':'Aspekty'}</title>
   {layout.lines.map((line,index)=><g key={index} data-flow-line={index} data-line-text={line.text} transform={`translate(${1+(line.left??0)+(c.kind==='notableAspects'&&c.textStyle?.align==='right'?Math.max(0,c.width-1-line.width):c.kind==='notableAspects'&&c.textStyle?.align==='center'?Math.max(0,c.width-1-line.width)/2:0)} 0)`}>{atomPositions(line.atoms).map(({atom,x,advance},i)=><g key={i}>{atom.style.background&&<rect data-aspect-highlight="true" data-highlight-field={atom.fieldId} x={atom.icon==='checkbox'?x-1:x} y={line.top+(line.height-highlightHeight(line.height))/2} width={Math.max(0,advance+(atom.icon==='checkbox'?1:0))} height={highlightHeight(line.height)} fill={atom.style.background}/>} {atom.icon==='checkbox'?<g role={onToggle?'checkbox':undefined} aria-label={items.find(item=>item.fieldId===atom.fieldId)?.text} aria-checked={onToggle?values[atom.fieldId!]===true:undefined} tabIndex={onToggle?0:undefined} style={{pointerEvents:onToggle?'all':undefined,cursor:onToggle?'pointer':undefined}} onClick={event=>{if(onToggle){event.stopPropagation();onToggle(atom.fieldId!);}}} onKeyDown={event=>{if(onToggle&&(event.key===' '||event.key==='Enter')){event.preventDefault();event.stopPropagation();onToggle(atom.fieldId!);}}}><rect data-aspect-field={atom.fieldId} x={x+.3} y={line.baseline-atom.size+.3} width={Math.max(.1,atom.size-.6)} height={Math.max(.1,atom.size-.6)} fill="#ffffff" stroke={preview||c.kind==='languages'?'#000000':'none'} strokeWidth=".6"/>{<path data-pdf-checkbox-mark="true" visibility={values[atom.fieldId!]===true?undefined:'hidden'} d={`M${x+1} ${line.baseline-atom.size/2}l${atom.size*.25} ${atom.size*.25}l${atom.size*.5} -${atom.size*.55}`} stroke="#000" strokeWidth=".8" fill="none" pointerEvents="none"/>}</g>:<path d={glyphPathData(atom.glyph,x,line.baseline,atom.size)} fill={atom.style.color}/>} {atom.style.underline&&<path d={`M${x} ${line.baseline+atom.size*.1}h${advance}`} stroke={atom.style.color} strokeWidth={Math.max(.25,atom.size*.045)}/>}</g>)}</g>)}
  </svg>
  {layout.overflow&&<small className="ks-aspect-overflow" role="alert">Tekst się nie mieści</small>}
 </div>;
}
