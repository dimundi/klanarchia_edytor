import {handDrawnDigits,handDrawnDigitBounds} from './hand-drawn-digits';
import {numberFieldLimits,type SheetComponent} from './sheet-template-model';
import {loadSheetTextFonts} from './card-fonts';
import {layoutCardText,atomPositions} from './card-text-engine';
import {glyphPathData} from './glyph-path';

const ns='http://www.w3.org/2000/svg';
// Every allowed number has a transparent appearance. PDF scripts select a
// prepared drawing after editing; readers need not synthesize the pencil font.
export async function numberAppearances(c:SheetComponent,colour:string,opacity:string){
 const limits=numberFieldLimits(c.kind),marks:Record<string,string>={};
 const family=c.numberFontFamily??'handDrawn';
 const fonts=family==='handDrawn'?null:await loadSheetTextFonts(family);
 for(let value=limits.min;value<=limits.max;value++){
  if(limits.hideZero&&value===0)continue;
  const svg=document.createElementNS(ns,'svg');svg.setAttribute('xmlns',ns);svg.setAttribute('viewBox',`0 0 ${c.width} ${c.height}`);
  svg.setAttribute('width',String(Math.ceil(c.width*600/72)));svg.setAttribute('height',String(Math.ceil(c.height*600/72)));
  const group=document.createElementNS(ns,'g');group.setAttribute('opacity',opacity||'1');svg.append(group);
  const path=(d:string,transform?:string)=>{const p=document.createElementNS(ns,'path');p.setAttribute('d',d);p.setAttribute('fill',colour);p.setAttribute('fill-rule','evenodd');if(transform)p.setAttribute('transform',transform);return p;};
  if(family==='handDrawn'){
   const inner=document.createElementNS(ns,'svg');inner.setAttribute('width',String(c.width));inner.setAttribute('height',String(c.height));inner.setAttribute('preserveAspectRatio','xMidYMid meet');
   if(value===10){const one=handDrawnDigitBounds[1].split(' ').map(Number),zero=handDrawnDigitBounds[0].split(' ').map(Number),height=Math.max(one[3],zero[3]);inner.setAttribute('viewBox',`0 0 ${one[2]+2+zero[2]} ${height}`);inner.append(path(handDrawnDigits[1],`translate(${-one[0]} ${height-one[1]-one[3]})`),path(handDrawnDigits[0],`translate(${one[2]+2-zero[0]} ${height-zero[1]-zero[3]})`));}
   else{inner.setAttribute('viewBox',handDrawnDigitBounds[value]);inner.append(path(handDrawnDigits[value]));}
   group.append(inner);
  }else if(fonts){
   const fontSize=Math.max(4,Math.min(72,c.height*.72,c.width));
   const layout=layoutCardText([{text:String(value),style:{font:'libertine',fontSize,lineHeight:1.2,letterSpacing:0,color:colour,bold:false,italic:false}}],fonts,{width:Math.max(.1,c.width-2),height:c.height},'pl',false);
   for(const line of layout.lines)for(const {atom,x} of atomPositions(line.atoms))group.append(path(glyphPathData(atom.glyph,1+x+Math.max(0,c.width-2-line.width)/2,line.baseline+Math.max(0,(c.height-layout.height)/2),atom.size)));
  }
  const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml'}));
  try{const img=new Image();img.src=url;await img.decode();const canvas=document.createElement('canvas');canvas.width=Number(svg.getAttribute('width'));canvas.height=Number(svg.getAttribute('height'));const context=canvas.getContext('2d');if(!context)throw Error('Nie można przygotować cyfry PDF.');context.drawImage(img,0,0);marks[String(value)]=canvas.toDataURL('image/png');}finally{URL.revokeObjectURL(url);}
 }
 return marks;
}
