export const pageWidth=595.2756,pageHeight=841.8898;
export type ImageAsset={id:string;name?:string;url:string;width:number;height:number};
export type Layer={id:string;name:string;visible:boolean;locked:boolean};
export const componentNames={image:'Grafika',heat:'Żar',resources:'Zasoby',aspectUses:'Użycia aspektów frakcji',checkbox:'Checkbox',text:'Pole tekstowe',talent:'Miejsce na talent',aspect:'Aspekt',aspects:'Pole aspektów',languages:'Pole języków',language:'Język'} as const;
export type ComponentKind=keyof typeof componentNames;
export type AspectFlowStyle={fontSize:number;lineHeight:number;checkboxSize:number;gap:number};
export const defaultAspectFlowStyle:AspectFlowStyle={fontSize:9,lineHeight:10.8,checkboxSize:6,gap:4};
export type AspectFlowItem={fieldId:string;recordId:number;text:string;description?:string;short?:boolean;custom?:true};
export type SheetComponent={id:string;layerId:string;kind:ComponentKind;name:string;x:number;y:number;width:number;height:number;visible:boolean;locked:boolean;opacity:number;variantId?:string;imageId?:string;fieldId?:string;fieldIds?:string[];visualGroup?:string;visualGroupName?:string;heatPositions?:{x:number;y:number;width?:number;height?:number;visualGroup?:string;visualGroupName?:string}[];groupId?:string;recordId?:number|null;aspectItems?:AspectFlowItem[];aspectStyle?:AspectFlowStyle;textExclusion?:{x:number;y:number;width:number;height:number}};
export type Sheet={schemaVersion:4;kind:'sheet-template';name:string;page:'A4';variants?:{id:string;name:string}[];layers:Layer[];components:SheetComponent[]};
export type SheetItem={id:string;revision:number;template:Sheet;images:Record<string,ImageAsset>;updatedAt:string};
export function emptySheet(name:string):SheetItem{return {id:crypto.randomUUID(),revision:0,template:{schemaVersion:4,kind:'sheet-template',name,page:'A4',variants:[],layers:[{id:crypto.randomUUID(),name:'Warstwa 1',visible:true,locked:false}],components:[]},images:{},updatedAt:''};}
export function fitImage(image:ImageAsset){const ratio=Math.min(pageWidth/image.width,pageHeight/image.height);const width=image.width*ratio,height=image.height*ratio;return {x:(pageWidth-width)/2,y:(pageHeight-height)/2,width,height};}
export function originalImageSize(image:ImageAsset){return {width:image.width*72/300,height:image.height*72/300};}
export function placeOriginalImage(image:ImageAsset){const size=originalImageSize(image);return {...size,x:Math.max(0,(pageWidth-size.width)/2),y:Math.max(0,(pageHeight-size.height)/2)};}
export function makeComponent(kind:Exclude<ComponentKind,'image'>,layerId:string,index:number):SheetComponent{
 const sizes:Record<Exclude<ComponentKind,'image'>,[number,number]>={heat:[14,14],resources:[22.1,22.1],aspectUses:[14,14],checkbox:[14,14],text:[150,24],talent:[185.67,101.76],aspect:[8,8],aspects:[160,110],languages:[160,110],language:[14,14]};
 const id=crypto.randomUUID();const [width,height]=sizes[kind];
 return {id,layerId,kind,name:componentNames[kind],x:40+(index%5)*12,y:40+(index%5)*22,width,height,visible:true,locked:false,opacity:1,
 ...((kind==='heat'||kind==='aspectUses')?{heatPositions:[{x:0,y:0},{x:22,y:0},{x:44,y:0}],groupId:crypto.randomUUID(),fieldIds:[crypto.randomUUID(),crypto.randomUUID(),crypto.randomUUID()]}:{fieldId:crypto.randomUUID()}),
 ...(['aspect','language'].includes(kind)?{recordId:null}:{}),...((kind==='aspects'||kind==='languages')?{aspectItems:[],aspectStyle:{...defaultAspectFlowStyle}}:{})};
}

export function componentParts(c:SheetComponent):{component:SheetComponent;heatIndex?:number}[]{return (c.kind==='heat'||c.kind==='aspectUses')?(c.heatPositions??[{x:0,y:0},{x:22,y:0},{x:44,y:0}]).map((p,heatIndex)=>({component:{...c,x:c.x+p.x,y:c.y+p.y,width:p.width??c.width,height:p.height??c.height,visualGroup:p.visualGroup,visualGroupName:p.visualGroupName},heatIndex})):[{component:c}];}

export const matchesSheetVariant=(c:SheetComponent,variantId?:string|null)=>!c.variantId||c.variantId===variantId;
export function activeSheetComponents(sheet:Sheet,variantId?:string|null){const layers=new Set(sheet.layers.filter(l=>l.visible).map(l=>l.id));return sheet.components.filter(c=>c.visible&&layers.has(c.layerId)&&matchesSheetVariant(c,variantId));}
