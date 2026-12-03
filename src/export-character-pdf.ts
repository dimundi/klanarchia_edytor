import {pageWidth,pageHeight} from './sheet-template-model';
import type {SheetCard} from './sheet-card-model';
import {talentAvailabilityField} from './talent-availability';
import {assetData,flattenMasks} from './export-talent-pdf';
import type {AcroFormCheckBox} from 'jspdf';

const ns='http://www.w3.org/2000/svg';
type Box={x:number;y:number;width:number;height:number};
type Check=Box&{name:string;checked:boolean;mark:string};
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
export async function exportCharacterPdf(root:HTMLElement,card:SheetCard,options:{download?:boolean}={}){
 const paper=root.querySelector<HTMLElement>('.ks-card-paper');
 if(!paper)throw Error('Najpierw otwórz kartę.');
 if(paper.querySelector('[data-text-status=loading],[role=status]'))throw Error('Poczekaj na wczytanie podglądu.');
 if(paper.querySelector('[data-text-status=error],[role=alert]'))throw Error('Popraw błędy podglądu przed eksportem PDF.');
 const scale=parseFloat(paper.style.width)/pageWidth,origin=paper.getBoundingClientRect();
 const box=(element:Element):Box=>{const r=element.getBoundingClientRect();return {x:(r.left-origin.left)/scale,y:(r.top-origin.top)/scale,width:r.width/scale,height:r.height/scale};};
 const checks:Check[]=[],texts:(Box&{name:string;value:string})[]=[];
 const page=document.createElementNS(ns,'svg');page.setAttribute('xmlns',ns);page.setAttribute('viewBox',`0 0 ${pageWidth} ${pageHeight}`);page.setAttribute('width',String(pageWidth));page.setAttribute('height',String(pageHeight));
 const assets=new Map<string,Promise<string>>();const data=(url:string)=>{if(!assets.has(url))assets.set(url,assetData(url));return assets.get(url)!;};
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
  const id=element.dataset.componentId!,bounds:Box={x:parseFloat(element.style.left)/scale,y:parseFloat(element.style.top)/scale,width:parseFloat(element.style.width)/scale,height:parseFloat(element.style.height)/scale};
  const group=document.createElementNS(ns,'g');group.setAttribute('opacity',element.style.opacity||'1');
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
  const input=element.querySelector<HTMLInputElement>('input.ks-card-text');if(input&&!source)texts.push({...bounds,name:element.dataset.componentField!,value:input.value});
  page.append(group);
 }
 const [{jsPDF,AcroFormCheckBox},{svg2pdf}]=await Promise.all([import('jspdf'),import('svg2pdf.js')]);
 // Empty AcroForm dictionaries must stay dictionaries, not compressed empty streams.
 const pdf=new jsPDF({unit:'pt',format:'a4',orientation:'portrait',compress:false,floatPrecision:8});pdf.setProperties({title:card.document.name,creator:'Klanarchia — Edytor'});
 const holder=document.createElement('div');holder.style.cssText='position:fixed;left:-100000px;top:0;pointer-events:none';holder.append(page);document.body.append(holder);
 try{
  await svg2pdf(page,pdf,{x:0,y:0,width:pageWidth,height:pageHeight,loadExternalStyleSheets:false,loadImages:true});
  const names=new Set<string>();
  for(const c of checks){
   if(names.has(c.name))throw Error('Powtórzony identyfikator pola PDF.');names.add(c.name);
   const alias='check-'+c.name;pdf.addImage(c.mark,'PNG',-10000,-10000,c.width,c.height,alias,'FAST');
   const images=(pdf.internal as unknown as {collections:{addImage_images:Record<string,{alias:string;index:number}>}}).collections.addImage_images;
   const image=Object.values(images).find(image=>image.alias===alias);if(!image)throw Error('Nie można osadzić oryginalnego checksa.');
   const field=new AcroFormCheckBox();Object.assign(field,{x:c.x,y:c.y,width:c.width,height:c.height,fieldName:c.name,value:c.checked?'On':'Off',defaultValue:c.checked?'On':'Off',appearanceState:c.checked?'On':'Off',showWhenPrinted:true});checkboxAppearance(field,image.index);pdf.addField(field);
  }
  if(texts.length){const url=new URL('./assets/talent-template/LinLibertine_R.ttf',import.meta.url).href;const encoded=(await data(url)).split(',')[1];pdf.addFileToVFS('LinuxLibertine.ttf',encoded);pdf.addFont('LinuxLibertine.ttf','LinuxLibertine','normal');}
  if(texts.length){pdf.setFont('LinuxLibertine','normal');pdf.setFontSize(12);for(const t of texts){pdf.saveGraphicsState();pdf.rect(t.x,t.y,t.width,t.height,null);pdf.clip();pdf.discardPath();pdf.text(t.value,t.x+1,t.y+Math.min(t.height-1,13));pdf.restoreGraphicsState();}}

  const blob=pdf.output('blob');if(options.download===false)return blob;const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=(card.document.name.replace(/[<>:"/\\|?*\x00-\x1f]/g,'-').slice(0,100)||'Klanarchia')+'.pdf';link.click();setTimeout(()=>URL.revokeObjectURL(url),30000);return blob;
 }finally{holder.remove();}
}
