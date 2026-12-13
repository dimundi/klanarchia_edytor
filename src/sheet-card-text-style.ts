import type {SheetComponent} from './sheet-template-model';
import {defaultAspectFlowStyle} from './sheet-template-model';
import type {SheetCardDocument} from './sheet-card-model';

export function withCardFontSize(component:SheetComponent,document:SheetCardDocument):SheetComponent{
 const fontSize=document.textFontSizes?.[component.id];
 if(fontSize===undefined)return component;
 if(component.kind==='languages'){
  const style=component.aspectStyle??defaultAspectFlowStyle;
  return {...component,aspectStyle:{...style,fontSize,lineHeight:style.lineHeight*fontSize/style.fontSize}};
 }
 return {...component,textStyle:{...(component.textStyle??{fontSize:12,align:'left',fontFamily:'libertine'}),fontSize}};
}
