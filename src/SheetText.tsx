import {useContext,useEffect,useMemo,useState} from 'react';
import {loadSheetTextFonts,type CardFonts} from './card-fonts';
import {glyphPathData} from './glyph-path';
import {layoutCardText,atomPositions,type RunStyle} from './card-text-engine';
import {isMultilineText,type SheetComponent} from './sheet-template-model';
import AspectFlow,{AspectStyleContext} from './AspectFlow';
import {canonicalColourId,blackColourId} from './palette';
import type {Colour} from './styles-colors-model';
export function sheetTextColour(c:SheetComponent,colours:Colour[]){return colours.find(colour=>colour.id===canonicalColourId(c.textStyle?.colourId??blackColourId))?.value??'#000000';}
export const defaultSheetTextStyle={fontSize:12,align:'left' as const,fontFamily:'libertine' as const};
export function SheetTextValue({component:c,value,colour}:{component:SheetComponent;value:string;colour?:string}){
 if(c.kind==='notableAspects'){const size=(c.textStyle??defaultSheetTextStyle).fontSize;return <AspectFlow component={{...c,aspectStyle:{fontSize:size,lineHeight:size*1.2,checkboxSize:6,gap:4},aspectItems:value.split(',').map(text=>text.trim()).filter(Boolean).map((text,index)=>({text,fieldId:c.id+'_'+index,recordId:0}))}} preview={false}/>;}
 return <PlainTextValue component={c} value={value} colour={colour}/>;
}
function PlainTextValue({component:c,value,colour:override}:{component:SheetComponent;value:string;colour?:string}){
 const {colours}=useContext(AspectStyleContext),colour=override??sheetTextColour(c,colours);
 const family=c.textStyle?.fontFamily??'libertine';
 const [fonts,setFonts]=useState<CardFonts>(),[failed,setFailed]=useState(false);
 useEffect(()=>{let alive=true;setFonts(undefined);setFailed(false);loadSheetTextFonts(family).then(f=>{if(alive)setFonts(f);}).catch(()=>{if(alive)setFailed(true);});return()=>{alive=false;};},[family]);
 const result=useMemo(()=>{if(!fonts)return;try{const style=c.textStyle??defaultSheetTextStyle,size=style.fontSize,multi=isMultilineText(c.kind);const run:RunStyle={font:'libertine',fontSize:size,lineHeight:1.2,letterSpacing:0,color:colour,bold:false,italic:false};const layout=layoutCardText([{text:multi?value:value.replace(/[\r\n]/g,' '),style:run}],fonts,{width:Math.max(.1,c.width-2),height:c.height},'pl',multi);const offsetY=multi?0:Math.max(0,(c.height-layout.height)/2);return {overflow:layout.overflow,paths:layout.lines.flatMap(line=>atomPositions(line.atoms).map(({atom,x})=>glyphPathData(atom.glyph,1+x+(style.align==='right'?Math.max(0,c.width-2-line.width):style.align==='center'?Math.max(0,c.width-2-line.width)/2:0),line.baseline+offsetY,atom.size)))};}catch{return {error:true};}},[fonts,c.width,c.height,c.kind,c.textStyle,value,colour]);
 if(!result?.paths)return <small role={failed||result?.error?'alert':'status'}>{failed||result?.error?'Błąd tekstu pola':'Wczytywanie fontu…'}</small>;
 return <svg className="ks-sheet-text-value" data-text-status="ready" data-flow-overflow={result.overflow?'true':'false'} viewBox={'0 0 '+c.width+' '+c.height} width="100%" height="100%" overflow="hidden" aria-label={value} style={{display:'block',pointerEvents:'none'}}>{result.paths.map((d,i)=><path key={i} d={d} fill={colour}/>)}</svg>;
}
export function SheetTextControl({component:c,value,onChange}:{component:SheetComponent;value:string;onChange:(value:string)=>void}){return isMultilineText(c.kind)?<><textarea aria-label={c.name} rows={6} maxLength={4000} value={value} onChange={e=>onChange(e.target.value)}/>{c.kind==='notableAspects'&&<small>Wpisz aspekty po przecinku.</small>}</>:<input aria-label={c.name} maxLength={4000} value={value} onChange={e=>onChange(e.target.value)}/>;}
export function SheetTextInput({component:c,value,scale,disabled,onFocus,onChange}:{component:SheetComponent;value:string;scale:number;disabled:boolean;onFocus:()=>void;onChange:(value:string)=>void}){const {colours}=useContext(AspectStyleContext);const style=c.textStyle??defaultSheetTextStyle,multi=isMultilineText(c.kind);const props={className:'ks-card-text','aria-label':c.name,value,disabled,maxLength:4000,style:{'--ks-text-colour':sheetTextColour(c,colours),position:'absolute' as const,inset:0,width:'100%',height:'100%',boxSizing:'border-box' as const,fontFamily:style.fontFamily==='immortal'?'KE Sheet Immortal, serif':'KE Sheet Libertine, serif',fontSize:style.fontSize*scale,textAlign:style.align,lineHeight:1.2,padding:'0 '+scale+'px',border:0,resize:'none' as const},onFocus,onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>onChange(e.target.value)};return <div className="ks-text-field" style={{position:'relative',width:'100%',height:'100%'}}><SheetTextValue component={c} value={value}/>{multi?<textarea {...props}/>:<input {...props}/>}</div>;}
