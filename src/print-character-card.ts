import {pageWidth,pageHeight} from './sheet-template-model';

export async function printCharacterCard(root:HTMLElement,title:string){
 const paper=root.querySelector<HTMLElement>('.ks-card-paper');
 if(!paper)throw Error('Otwórz kartę przed drukowaniem.');
 if(paper.querySelector('[data-text-status=loading],[role=status]'))throw Error('Poczekaj na wczytanie podglądu przed drukowaniem.');
 if(paper.querySelector('[data-text-status=error],[role=alert]'))throw Error('Nie można wydrukować karty z błędem podglądu.');
 for(const component of paper.querySelectorAll('[data-component-kind=image]')){const img=component.querySelector('img');if(!img?.complete||!img.naturalWidth)throw Error('Poczekaj na wczytanie grafik przed drukowaniem.');}
 const scale=parseFloat(paper.style.width)/pageWidth;
 const clone=paper.cloneNode(true) as HTMLElement;
 clone.querySelectorAll('[data-editor-only]').forEach(node=>node.remove());
 clone.style.cssText=`position:relative;width:${pageWidth}pt;height:${pageHeight}pt;background:white;overflow:hidden;`;
 for(const c of clone.querySelectorAll<HTMLElement>('.ks-card-component')){
  for(const key of ['left','top','width','height'] as const)c.style[key]=parseFloat(c.style[key])/scale+'pt';
  c.classList.remove('ks-card-component-selected');
 }
 for(const input of clone.querySelectorAll<HTMLInputElement|HTMLTextAreaElement>('input,textarea')){
  if(input.closest('.ks-text-field')){input.remove();continue;}
  const text=document.createElement('div');text.className='kc-print-text';text.textContent=input.value;input.replaceWith(text);
 }
 const frame=document.createElement('iframe');frame.title='Wydruk karty postaci';frame.style.cssText='position:fixed;width:1px;height:1px;left:-10000px;border:0';document.body.append(frame);
 const doc=frame.contentDocument!,win=frame.contentWindow!;
 doc.open();doc.write('<!doctype html><html><head><meta charset="utf-8"><style>@page{size:A4 portrait;margin:0}html,body{margin:0;padding:0;background:white}*{box-sizing:border-box;print-color-adjust:exact;-webkit-print-color-adjust:exact}.ks-card-component>img{width:100%;height:100%;object-fit:fill;display:block}.ks-aspect-flow{width:100%;height:100%}.ks-aspect-flow svg{display:block}.ks-card-component>svg.kt-thumbnail{display:block;width:100%!important;height:100%!important;max-width:none;max-height:none;box-shadow:none}.ks-card-check{display:block;width:100%;height:100%;padding:0;margin:0;border:0;background:transparent;min-width:0;min-height:0;line-height:0;font-size:0;appearance:none}.ks-card-check>svg{display:block;width:100%;height:100%}.kc-print-text{font:12pt Georgia,serif;color:black;white-space:pre-wrap}.ks-placeholder,.ks-aspect-overflow{display:none}</style></head><body></body></html>');doc.close();doc.title=title;doc.body.append(clone);
 let timer:ReturnType<typeof setTimeout>|undefined;
 const cleanup=()=>{if(timer)clearTimeout(timer);frame.remove();};
 try{
  await Promise.all(Array.from(doc.images).map(img=>img.decode()));
  await doc.fonts.ready;
  win.addEventListener('afterprint',cleanup,{once:true});
  timer=setTimeout(cleanup,300000);
  win.focus();win.print();
 }catch{cleanup();throw Error('Nie udało się przygotować grafik do wydruku. Poczekaj na ich wczytanie i spróbuj ponownie.');}
}
