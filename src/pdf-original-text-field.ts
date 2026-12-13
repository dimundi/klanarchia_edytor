import {AcroFormCheckBox,AcroFormPushButton,AcroFormTextField,type jsPDF} from 'jspdf';

export type OriginalTextField={x:number;y:number;width:number;height:number;name:string;label:string;value:string;mark:string;fontSize:number;fontId?:string;align:'left'|'center'|'right';multiline?:boolean;maxLength:number;validation?:string;numberMarks?:Record<string,string>;hideZero?:boolean};
const unicode=(value:string)=>'<FEFF'+Array.from({length:value.length},(_,i)=>value.charCodeAt(i).toString(16).padStart(4,'0')).join('')+'>';
const action=(code:string)=>'<< /S /JavaScript /JS ('+code.replace(/[^\x00-\x7f]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0')).replace(/[\\()]/g,'\\$&')+') >>';

// Firefox renders editable widgets as native inputs and ignores their normal
// appearance. Readonly checkboxes preserve and restore custom On/Off artwork.
// The transparent button opens the real field without storing a second value.
export function addOriginalTextField(pdf:jsPDF,n:OriginalTextField){
 type Appearance={stream:string;BBox:number[]};
 const internal=pdf.internal as unknown as {collections:{addImage_images:Record<string,{alias:string;index:number}>}};
 const helpers:{name:string;value:string}[]=[];
 const marks=n.numberMarks??{[n.value]:n.mark};
 for(const [value,mark] of Object.entries(marks)){
  const helperName='__original_'+n.name+(n.numberMarks?'_'+value:'');
  const alias='field-art-'+n.name+'_'+value;pdf.addImage(mark,'PNG',-10000,-10000,n.width,n.height,alias,'FAST');
  const image=Object.values(internal.collections.addImage_images).find(i=>i.alias===alias);if(!image)throw Error('Nie można osadzić wyglądu pola.');
  const initial=value!==''&&value===n.value,display=new AcroFormCheckBox();
  Object.assign(display,{x:n.x,y:n.y,width:n.width,height:n.height,fieldName:helperName,value:initial?'On':'Off',defaultValue:initial?'On':'Off',appearanceState:initial?'On':'Off',readOnly:true,showWhenPrinted:true});
  Object.defineProperty(display,'TU',{value:unicode(n.label),enumerable:true});
  const serializedDisplay=display as unknown as {getKeyValueListForStream:()=>{key:string;value:unknown}[]};
  const displayKeys=serializedDisplay.getKeyValueListForStream.bind(display);
  serializedDisplay.getKeyValueListForStream=()=>[...displayKeys().filter(k=>k.key!=='F'),{key:'F',value:initial?'4':'2'}];
  const original=display as AcroFormCheckBox&{appearanceStreamContent:{N:{On:(f:AcroFormCheckBox)=>Appearance;Off?:(f:AcroFormCheckBox)=>Appearance}}};
  const factory=original.appearanceStreamContent.N.On;
  const appearance=(f:AcroFormCheckBox,on:boolean)=>{const a=factory(f);a.BBox=[0,0,n.width,n.height];a.stream=on?'q\n'+n.width+' 0 0 '+n.height+' 0 0 cm\n/I'+image.index+' Do\nQ':'q\nQ';return a;};
  // Off has no artwork. Supplying an empty Off canvas makes Firefox apply its
  // blue highlight even to hidden variants (one layer per possible number).
  original.appearanceStreamContent={N:{On:f=>appearance(f,true)}};
  pdf.addField(display);helpers.push({name:helperName,value});
 }
 const editName='__edit_'+n.name,fieldRef='this.getField('+JSON.stringify(n.name)+')',editRef='this.getField('+JSON.stringify(editName)+')';
 const clear=helpers.map(h=>'this.getField('+JSON.stringify(h.name)+').value="Off";this.getField('+JSON.stringify(h.name)+').display=1;').join('');
 const edit=new AcroFormPushButton();Object.assign(edit,{x:n.x,y:n.y,width:n.width,height:n.height,fieldName:editName,showWhenPrinted:true});
 Object.defineProperty(edit,'TU',{value:unicode(n.label),enumerable:true});
 Object.defineProperty(edit,'A',{value:action(clear+editRef+'.display=1;'+fieldRef+'.display=0;'+fieldRef+'.setFocus();'),enumerable:true});
 // The button is only a click target: no caption or artwork to reappear on save.
 pdf.addField(edit);
 const field=new AcroFormTextField();
 Object.assign(field,{x:n.x,y:n.y,width:n.width,height:n.height,fieldName:n.name,value:n.value,defaultValue:n.value,maxLength:n.maxLength,multiline:!!n.multiline,textAlign:n.align,fontName:'helvetica',fontSize:n.fontSize,color:'#000000',doNotSpellCheck:true,showWhenPrinted:true});
 Object.defineProperty(field,'TU',{value:unicode(n.label),enumerable:true});
 // jsPDF omits DA for text fields and does not encode Unicode V/DV safely.
 // Hidden initially; the original button opens it with its actual initial value.
 const serialized=field as unknown as {getKeyValueListForStream:()=>{key:string;value:unknown}[]};
 const keys=serialized.getKeyValueListForStream.bind(field);
 serialized.getKeyValueListForStream=()=>[...keys().filter(k=>!['DA','V','DV','F'].includes(k.key)),{key:'V',value:unicode(n.value)},{key:'DV',value:unicode(n.value)},{key:'DA',value:'(/'+(n.fontId??'F1')+' '+n.fontSize+' Tf 0 g)'},{key:'F',value:'2'}];
 const restore=helpers.map(h=>{const ref='this.getField('+JSON.stringify(h.name)+')',match='v!==""&&v==='+JSON.stringify(h.value);return ref+'.value='+match+'?"On":"Off";'+ref+'.display='+match+'?0:1;';}).join('');
 const blur='var v=String(event.target.value);'+(n.hideZero?'if(v==="0")v="";':'')+restore+(n.numberMarks?'event.target.display=1;'+editRef+'.display=0;':'if(v==='+JSON.stringify(n.value)+'){event.target.display=1;'+editRef+'.display=0;}');
 Object.defineProperty(field,'AA',{value:'<< /Bl '+action(blur)+(n.validation?' /V '+action(n.validation):'')+' >>',enumerable:true});
 pdf.addField(field);
 // Do not let jsPDF add a competing appearance or corrupt Unicode by extracting
 // text from it. The invisible editor has a real value and explicit DA.
 Object.defineProperty(field,'hasAppearanceStream',{value:false,configurable:true});
 // Supply font resources even though the editor starts hidden. Without an AP
 // resource dictionary Firefox cannot find the embedded Unicode font on save.
 type TextAppearance={stream:string;BBox:number[]};
 const reference=new AcroFormCheckBox() as AcroFormCheckBox&{appearanceStreamContent:{N:{On:(f:AcroFormCheckBox)=>TextAppearance}}};
 const styled=field as unknown as AcroFormCheckBox&{caption:string};styled.caption='3';
 Object.defineProperty(field,'AP',{enumerable:true,get:()=>{const a=reference.appearanceStreamContent.N.On(styled);a.BBox=[0,0,n.width,n.height];a.stream='q\nQ';(pdf.internal as unknown as {acroformPlugin:{xForms:TextAppearance[]}}).acroformPlugin.xForms.push(a);return '<< /N '+String(a)+' >>';}});
 // Firefox renders hidden checkbox canvases before initializing form scripts.
 // Reapply visibility from the saved On/Off states on every document opening;
 // otherwise highlights from unused variants can stack over the active digit.
 return helpers.map(h=>{const ref='this.getField('+JSON.stringify(h.name)+')';return ref+'.display='+ref+'.value==="Off"?1:0;';}).join('');
}
