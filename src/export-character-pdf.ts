import {numberAppearances} from './pdf-number-appearance';
import {addOriginalTextField,type OriginalTextField} from './pdf-original-text-field';
import {withCardFontSize} from './sheet-card-text-style';
import {sheetCardDisplayName} from './SheetCardName';
import {pageWidth,pageHeight,isNumberField,numberFieldLimits,isTextField,isMultilineText} from './sheet-template-model';
import type {SheetCard} from './sheet-card-model';
import {talentAvailabilityField} from './talent-availability';
import {assetData,flattenMasks} from './export-talent-pdf';
import type {AcroFormCheckBox} from 'jspdf';

const ns='http://www.w3.org/2000/svg';
export const CHARACTER_PDF_RENDERER_VERSION=14;
type Box={x:number;y:number;width:number;height:number};
type Check=Box&{name:string;checked:boolean;mark:string};
type NumberField=Box&{name:string;label:string;value:string;max:number;min:number;mark:string;numberMarks:Record<string,string>;hideZero:boolean};
// Explicit transparent On/Off appearances preserve the artwork underneath,
// especially the hexagon, and allow an initially checked field to be unchecked.
function checkboxAppearance(field:AcroFormCheckBox,imageIndex:number){
 type Appearance={stream:string};
 type Factory=(field:AcroFormCheckBox)=>Appearance;
 const internal=field as AcroFormCheckBox&{appearanceStreamContent:{N:{On:Factory;Off?:Factory};D?:unknown}};
 const factory=internal.appearanceStreamContent.N.On;
 const off:Factory=f=>{const appearance=factory(f);appearance.stream='q\nQ';return appearance;};
 const on:Factory=f=>{const appearance=factory(f);appearance.stream=`q\n${f.width} 0 0 ${f.height} 0 0 cm\n/I${imageIndex} Do\nQ`;return appearance;};
 internal.appearanceStreamContent={N:{On:on,Off:off},D:{On:on,Off:off}};
}
export function characterPreviewError(paper:Element,card:SheetCard):string|null{
 const errors=[...paper.querySelectorAll('[data-text-status=error],[role=alert]')];
 if(!errors.length)return null;
 const details=[...new Set(errors.map(element=>{
  const id=element.closest<HTMLElement>('[data-component-id]')?.dataset.componentId;
  const name=card.template.template.components.find(c=>c.id===id)?.name;
  const message=element.textContent?.trim()||'Błąd podglądu';
  return (name?'„'+name+'”: ':'')+message;
 }))];
 return 'Karta „'+sheetCardDisplayName(card)+'” — '+details.join('; ')+'. Popraw wskazane pola przed przygotowaniem PDF.';
}
export async function exportCharacterPdf(root:HTMLElement,card:SheetCard,options:{download?:boolean;signal?:AbortSignal}={}){
 const checkCancelled=()=>options.signal?.throwIfAborted();checkCancelled();
 const paper=root.querySelector<HTMLElement>('.ks-card-paper');
 if(!paper)throw Error('Najpierw otwórz kartę.');
 if(paper.querySelector('[data-text-status=loading],[role=status]'))throw Error('Poczekaj na wczytanie podglądu.');
 const previewError=characterPreviewError(paper,card);if(previewError)throw Error(previewError);
 const scale=parseFloat(paper.style.width)/pageWidth,origin=paper.getBoundingClientRect();
 const box=(element:Element):Box=>{const r=element.getBoundingClientRect();return {x:(r.left-origin.left)/scale,y:(r.top-origin.top)/scale,width:r.width/scale,height:r.height/scale};};
 const checks:Check[]=[],numbers:NumberField[]=[],texts:OriginalTextField[]=[];
 const page=document.createElementNS(ns,'svg');page.setAttribute('xmlns',ns);page.setAttribute('viewBox',`0 0 ${pageWidth} ${pageHeight}`);page.setAttribute('width',String(pageWidth));page.setAttribute('height',String(pageHeight));
 const numberMarksCache=new Map<string,Promise<Record<string,string>>>();
 const assets=new Map<string,Promise<string>>();const data=(url:string)=>{checkCancelled();if(!assets.has(url))assets.set(url,assetData(url));return assets.get(url)!;};
 // Reuse the actual rendered mark, including its asset, colour, geometry and
 // irregular edges. A transparent 600 dpi appearance also handles alpha masks.
 const originalMark=async(mark:SVGElement,field:Box,opacity:string)=>{
  const matrix=(mark as SVGGraphicsElement).getScreenCTM();if(!matrix)throw Error('Nie można odczytać położenia checksa.');
  const svg=document.createElementNS(ns,'svg');svg.setAttribute('xmlns',ns);svg.setAttribute('viewBox',`${field.x} ${field.y} ${field.width} ${field.height}`);svg.setAttribute('width',String(Math.ceil(field.width*600/72)));svg.setAttribute('height',String(Math.ceil(field.height*600/72)));
  const g=document.createElementNS(ns,'g');g.setAttribute('transform',`matrix(${matrix.a/scale} ${matrix.b/scale} ${matrix.c/scale} ${matrix.d/scale} ${(matrix.e-origin.left)/scale} ${(matrix.f-origin.top)/scale})`);g.setAttribute('opacity',opacity||'1');
  const copy=mark.cloneNode(true) as SVGElement;copy.removeAttribute('visibility');copy.removeAttribute('transform');
  for(const img of [...(copy.matches('image')?[copy]:[]),...copy.querySelectorAll('image')]){const href=img.getAttribute('href');if(href&&!href.startsWith('data:'))img.setAttribute('href',await data(new URL(href,location.href).href));}
  g.append(copy);svg.append(g);
  const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml'}));
  try{const img=new Image();img.src=url;await img.decode();const canvas=document.createElement('canvas');canvas.width=Number(svg.getAttribute('width'));canvas.height=Number(svg.getAttribute('height'));const ctx=canvas.getContext('2d');if(!ctx)throw Error('Nie można przygotować checksa.');ctx.drawImage(img,0,0,canvas.width,canvas.height);return canvas.toDataURL('image/png');}finally{URL.revokeObjectURL(url);}
 };
 for(const element of paper.querySelectorAll<HTMLElement>('.ks-card-component')){
  checkCancelled();
  const id=element.dataset.componentId!,bounds:Box={x:parseFloat(element.style.left)/scale,y:parseFloat(element.style.top)/scale,width:parseFloat(element.style.width)/scale,height:parseFloat(element.style.height)/scale};
  const group=document.createElementNS(ns,'g');group.setAttribute('opacity',element.style.opacity||'1');
  const component=card.template.template.components.find(c=>c.id===id);
  if(component&&isNumberField(component.kind)){
   const source=element.querySelector<SVGSVGElement>('svg');if(!source)throw Error('Poczekaj na wczytanie cyfr.');
   const limits=numberFieldLimits(component.kind),raw=String(card.document.values[component.fieldId!]??''),value=limits.hideZero&&raw==='0'?'':raw;
   // The original digit belongs to the field appearance, not to the static page,
   // so replacing it in a PDF reader cannot leave an old digit underneath.
   const mark=document.createElementNS(ns,'g');mark.setAttribute('visibility','hidden');mark.setAttribute('fill',source.getAttribute('fill')||'#000');
   for(const node of [...source.childNodes])mark.append(node.cloneNode(true));source.append(mark);
   const colour=source.querySelector('path[fill]')?.getAttribute('fill')||source.getAttribute('data-number-colour')||source.getAttribute('data-text-colour')||source.getAttribute('fill')||'#bfbfbf';
   const key=JSON.stringify([component.width,component.height,component.kind,component.numberFontFamily,colour,element.style.opacity]);
   if(!numberMarksCache.has(key))numberMarksCache.set(key,numberAppearances(component,colour,element.style.opacity));
   try{numbers.push({...bounds,name:component.fieldId!,label:component.name,value,min:limits.min,max:limits.max,numberMarks:await numberMarksCache.get(key)!,hideZero:limits.hideZero,mark:await originalMark(mark,bounds,element.style.opacity)});}finally{mark.remove();}
   continue;
  }
  if(component&&isTextField(component.kind)&&component.kind!=='staticText'&&component.kind!=='cardName'){
   const source=element.querySelector<SVGSVGElement>('svg');if(!source)throw Error('Poczekaj na wczytanie tekstu.');
   const effective=withCardFontSize(component,card.document),style=effective.textStyle;
   const mark=document.createElementNS(ns,'g');mark.setAttribute('visibility','hidden');
   for(const node of [...source.childNodes])mark.append(node.cloneNode(true));source.append(mark);
   try{texts.push({...bounds,name:component.fieldId!,label:component.name,value:String(card.document.values[component.fieldId!]??''),fontSize:style?.fontSize??12,align:style?.align??'left',multiline:isMultilineText(component.kind),maxLength:4000,mark:await originalMark(mark,bounds,element.style.opacity)});}finally{mark.remove();}
   continue;
  }
  const image=element.querySelector('img');
  if(element.dataset.componentKind==='image'){
   if(!image?.complete||!image.naturalWidth)throw Error('Poczekaj na wczytanie grafik.');
   const node=document.createElementNS(ns,'image');for(const [key,value] of Object.entries(bounds))node.setAttribute(key,String(value));node.setAttribute('href',await data(image.src));node.setAttribute('preserveAspectRatio','none');group.append(node);
  }
  const source=element.querySelector<SVGSVGElement>('svg');
  if(source){
   for(const rect of source.querySelectorAll<SVGRectElement>('[data-aspect-field]')){const field=box(rect),pad=.4;field.x-=pad;field.y-=pad;field.width+=2*pad;field.height+=2*pad;checks.push({...field,name:rect.dataset.aspectField!,checked:card.document.values[rect.dataset.aspectField!]===true,mark:await originalMark(rect.parentElement!.querySelector<SVGElement>('[data-pdf-checkbox-mark]')!,field,element.style.opacity)});}
   const heat=element.querySelector<HTMLElement>('[data-pdf-field]');if(heat){const field=box(source.querySelector('rect')!);checks.push({...field,name:heat.dataset.pdfField!,checked:heat.dataset.pdfChecked==='true',mark:await originalMark(source.querySelector<SVGElement>('[data-pdf-checkbox-mark]')!,field,element.style.opacity)});}
   const hex=source.querySelector<SVGRectElement>('[data-talent-availability-box]');if(hex){const field=box(hex);checks.push({...field,name:talentAvailabilityField(id),checked:hex.dataset.pdfChecked==='true',mark:await originalMark(source.querySelector<SVGElement>('[data-hex-mark]')!,field,element.style.opacity)});}
   const clone=source.cloneNode(true) as SVGSVGElement;
   // All mutable marks belong to PDF fields, never to the static page image.
   clone.querySelectorAll('[data-hex-mark],[data-pdf-checkbox-mark],[data-talent-availability]').forEach(n=>n.remove());
   clone.querySelectorAll('[data-aspect-field]').forEach(rect=>rect.parentElement?.querySelectorAll('path').forEach(n=>n.remove()));
   clone.removeAttribute('style');clone.removeAttribute('class');clone.removeAttribute('aria-hidden');
   for(const [key,value] of Object.entries(bounds))clone.setAttribute(key,String(value));
   if(clone.querySelector('foreignObject'))throw Error('Poczekaj na wczytanie czcionek.');
   for(const img of clone.querySelectorAll('image')){const href=img.getAttribute('href');if(href&&!href.startsWith('data:'))img.setAttribute('href',await data(new URL(href,location.href).href));}
   await flattenMasks(clone,source.viewBox.baseVal.width,source.viewBox.baseVal.height);
   group.append(clone);
  }
  page.append(group);
 }
 const [{jsPDF,AcroFormCheckBox},{svg2pdf}]=await Promise.all([import('jspdf'),import('svg2pdf.js')]);
 const pdf=new jsPDF({unit:'pt',format:'a4',orientation:'portrait',compress:true,floatPrecision:8});pdf.setProperties({title:sheetCardDisplayName(card),creator:'Klanarchia — Edytor'});
 // Compress page content and full-resolution images losslessly. jsPDF also
 // passes AcroForm dictionaries through putStream without data; compressing
 // those would turn field dictionaries into invalid empty PDF streams.
 type StreamOptions={data?:string;filters?:string[];[key:string]:unknown};
 const streamWriter=pdf.internal as unknown as {putStream:(options?:StreamOptions)=>unknown};
 const writeStream=streamWriter.putStream;
 streamWriter.putStream=(options={})=>writeStream(options.data?.length?options:{...options,filters:[]});
 const holder=document.createElement('div');holder.style.cssText='position:fixed;left:-100000px;top:0;pointer-events:none';holder.append(page);document.body.append(holder);
 try{
  await svg2pdf(page,pdf,{x:0,y:0,width:pageWidth,height:pageHeight,loadExternalStyleSheets:false,loadImages:true});
  let textFontId:string|undefined;
  if(texts.length){
   const url=new URL('./assets/talent-template/LinLibertine_R.ttf',import.meta.url).href;
   pdf.addFileToVFS('SheetText.ttf',(await data(url)).split(',')[1]);pdf.addFont('SheetText.ttf','SheetText','normal');pdf.setFont('SheetText','normal');
   textFontId=String(pdf.getFont().id);
   // Seed Latin characters and punctuation a reader may insert later.
   // Otherwise PDF.js requests NeedAppearances when saving Polish text and
   // regenerates unrelated readonly original appearances as empty fields.
   const {loadCardFonts}=await import('./card-fonts');const font=(await loadCardFonts()).regular;
   const characters=Object.keys(font.tables.cmap.glyphIndexMap).map(Number).filter(n=>(n>=32&&n<=0x24f)||(n>=0x2000&&n<=0x206f)||n===0x20ac).map(n=>String.fromCharCode(n)).join('');
   pdf.setFontSize(1);pdf.text(characters,-10000,-10000);
  }
  const names=new Set<string>();
  const initialiseFields:string[]=[];
  checkCancelled();
  for(const c of checks){
   if(names.has(c.name))throw Error('Powtórzony identyfikator pola PDF.');names.add(c.name);
   const alias='check-'+c.name;pdf.addImage(c.mark,'PNG',-10000,-10000,c.width,c.height,alias,'FAST');
   const images=(pdf.internal as unknown as {collections:{addImage_images:Record<string,{alias:string;index:number}>}}).collections.addImage_images;
   const image=Object.values(images).find(image=>image.alias===alias);if(!image)throw Error('Nie można osadzić oryginalnego checksa.');
   const field=new AcroFormCheckBox();Object.assign(field,{x:c.x,y:c.y,width:c.width,height:c.height,fieldName:c.name,value:c.checked?'On':'Off',defaultValue:c.checked?'On':'Off',appearanceState:c.checked?'On':'Off',showWhenPrinted:true});checkboxAppearance(field,image.index);pdf.addField(field);
  }
  for(const n of numbers){
   if(names.has(n.name))throw Error('Powtórzony identyfikator pola PDF.');names.add(n.name);
   const pattern=n.max===10?'(?:[0-9]|10)':'['+n.min+'-'+n.max+']';
   initialiseFields.push(addOriginalTextField(pdf,{...n,label:n.label+' ('+n.min+'–'+n.max+')',fontSize:Math.max(4,n.height*.8),align:'center',maxLength:String(n.max).length,validation:'event.rc = /^(?:'+pattern+')?$/.test(event.value);'}));
  }
  for(const t of texts){
   if(names.has(t.name))throw Error('Powtórzony identyfikator pola PDF.');names.add(t.name);
   initialiseFields.push(addOriginalTextField(pdf,{...t,fontId:textFontId}));
  }
  if(initialiseFields.length)pdf.addJS(initialiseFields.join(''));

  checkCancelled();const blob=pdf.output('blob');if(options.download===false)return blob;const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=(sheetCardDisplayName(card).replace(/[<>:"/\\|?*\x00-\x1f]/g,'-').slice(0,100)||'Klanarchia')+'.pdf';link.click();setTimeout(()=>URL.revokeObjectURL(url),30000);return blob;
 }finally{holder.remove();}
}
