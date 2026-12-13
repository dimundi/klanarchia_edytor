import type {TraitKey} from './archetype-traits';
export const pageWidth=595.2756,pageHeight=841.8898;
export type ImageAsset={id:string;preview?:string;name?:string;url:string;width:number;height:number};
export type Layer={id:string;name:string;visible:boolean;locked:boolean};
export const componentNames={klanarchiaName:'Nazwa Klanarchii',klanarchiaBond:'Spoiwo Klanarchii',klanarchiaHeat:'Ilość żaru',klanarchiaGoal:'Dalekosiężny cel',klanarchiaGoalProgress:'Postęp dalekosiężnego celu',klanarchiaGlory:'Chwała',klanarchiaStatus:'Status Klanarchii',klanarchiaPopulation:'Populacja klanu',klanarchiaLifestyle:'Tryb życia klanu',klanarchiaTitles:'Tytuły',klanarchiaShame:'Hańba tekst',klanarchiaShameTrack:'Hańba',klanarchiaFavours:'Przysługi',image:'Grafika',heat:'Żar',darkInstinct:'Mroczny Instynkt',resources:'Zasoby',trait:'Cechy',advantageTokens:'Żetony przewagi',cardName:'Nazwa karty',characterName:'Imię lub przydomek',clan:'Klan',scar:'Skaza',clanRelations:'Relacje z klanami',notableAspects:'Aspekty warte odnotowania',experience:'Doświadczenie',threat:'Groźba',aspectUses:'Użycia aspektów frakcji',checkbox:'Checkbox',text:'Pole tekstowe',staticText:'Tekst stały',talent:'Talenty',darkGift:'Dary Ciemności',aspect:'Aspekt',aspects:'Pole aspektów',languages:'Pole języków',language:'Język'} as const;
export type ComponentKind=keyof typeof componentNames;
// Informational origin in the add menu; every kind remains usable on every card.
export const componentCardGroups=[{id:'common',name:'Wspólne'},{id:'archetype',name:'Karta archetypu'},{id:'faction',name:'Karta frakcji'},{id:'klanarchia',name:'Karta Klanarchii'}] as const;
export type ComponentCardGroup=typeof componentCardGroups[number]['id'];
export const componentCardGroup:Record<ComponentKind,ComponentCardGroup>={klanarchiaName:'klanarchia',klanarchiaBond:'klanarchia',klanarchiaHeat:'klanarchia',klanarchiaGoal:'klanarchia',klanarchiaGoalProgress:'klanarchia',klanarchiaGlory:'klanarchia',klanarchiaStatus:'klanarchia',klanarchiaPopulation:'klanarchia',klanarchiaLifestyle:'klanarchia',klanarchiaTitles:'klanarchia',klanarchiaShame:'klanarchia',klanarchiaShameTrack:'klanarchia',klanarchiaFavours:'klanarchia',image:'common',text:'common',staticText:'common',talent:'common',checkbox:'common',heat:'faction',darkInstinct:'faction',resources:'faction',aspectUses:'faction',darkGift:'faction',aspect:'faction',aspects:'faction',language:'faction',languages:'faction',trait:'archetype',advantageTokens:'archetype',cardName:'archetype',characterName:'archetype',clan:'archetype',scar:'archetype',clanRelations:'archetype',notableAspects:'archetype',experience:'archetype',threat:'archetype'};
export function componentMenuGroups(){return componentCardGroups.map(group=>({...group,kinds:(Object.keys(componentNames) as ComponentKind[]).filter(kind=>kind!=='checkbox'&&kind!=='aspect'&&componentCardGroup[kind]===group.id).sort((a,b)=>componentNames[a].localeCompare(componentNames[b],'pl'))}));}

export type AspectFlowStyle={fontSize:number;lineHeight:number;checkboxSize:number;gap:number};
export const defaultAspectFlowStyle:AspectFlowStyle={fontSize:9,lineHeight:10.8,checkboxSize:6,gap:4};
export type AspectFlowItem={fieldId:string;recordId:number;text:string;description?:string;short?:boolean;custom?:true};
export type SheetComponent={id:string;layerId:string;kind:ComponentKind;name:string;x:number;y:number;width:number;height:number;visible:boolean;locked:boolean;opacity:number;numberColourId?:string;numberFontFamily?:'handDrawn'|'libertine'|'immortal';variantId?:string;imageId?:string;fieldId?:string;pairedCheckboxId?:string;fieldIds?:string[];visualGroup?:string;visualGroupName?:string;heatPositions?:{x:number;y:number;width?:number;height?:number;visualGroup?:string;visualGroupName?:string}[];groupId?:string;traitKey?:TraitKey;recordId?:number|null;aspectItems?:AspectFlowItem[];aspectStyle?:AspectFlowStyle;textExclusion?:{x:number;y:number;width:number;height:number};text?:string;sampleText?:string;nameForms?:{masculine:string;feminine:string};textStyle?:{lineHeight?:number;fontSize:number;align:'left'|'center'|'right';colourId?:string;fontFamily?:'libertine'|'immortal'}};
export type Sheet={schemaVersion:4;kind:'sheet-template';name:string;page:'A4';talentColourId?:string;variants?:{id:string;name:string}[];layers:Layer[];components:SheetComponent[]};
export type SheetItem={id:string;revision:number;template:Sheet;images:Record<string,ImageAsset>;updatedAt:string};
export function emptySheet(name:string):SheetItem{return {id:crypto.randomUUID(),revision:0,template:{schemaVersion:4,kind:'sheet-template',name,page:'A4',variants:[],layers:[{id:crypto.randomUUID(),name:'Warstwa 1',visible:true,locked:false}],components:[]},images:{},updatedAt:''};}
export function fitImage(image:ImageAsset){const ratio=Math.min(pageWidth/image.width,pageHeight/image.height);const width=image.width*ratio,height=image.height*ratio;return {x:(pageWidth-width)/2,y:(pageHeight-height)/2,width,height};}
export function originalImageSize(image:ImageAsset){return {width:image.width*72/300,height:image.height*72/300};}
export function placeOriginalImage(image:ImageAsset){const size=originalImageSize(image);return {...size,x:Math.max(0,(pageWidth-size.width)/2),y:Math.max(0,(pageHeight-size.height)/2)};}
export function makeComponent(kind:Exclude<ComponentKind,'image'>,layerId:string,index:number):SheetComponent{
 const sizes:Record<Exclude<ComponentKind,'image'>,[number,number]>={klanarchiaName:[240,24],klanarchiaBond:[240,48],klanarchiaHeat:[34,26],klanarchiaGoal:[240,72],klanarchiaGoalProgress:[7,7],klanarchiaGlory:[7,7],klanarchiaStatus:[34,26],klanarchiaPopulation:[240,72],klanarchiaLifestyle:[7,7],klanarchiaTitles:[240,48],klanarchiaShame:[240,48],klanarchiaShameTrack:[7,7],klanarchiaFavours:[7,7],heat:[14,14],darkInstinct:[18,18],resources:[22.1,22.1],trait:[22.1,22.1],advantageTokens:[22.1,22.1],cardName:[160,24],characterName:[150,24],clan:[150,24],scar:[240,110],clanRelations:[240,110],notableAspects:[160,110],experience:[14,14],threat:[14,14],aspectUses:[14,14],checkbox:[14,14],text:[150,24],staticText:[180,40],talent:[185.67,101.76],darkGift:[185.67,101.76],aspect:[8,8],aspects:[160,110],languages:[160,110],language:[14,14]};
 const id=crypto.randomUUID();const [width,height]=sizes[kind];
 return {id,layerId,kind,name:componentNames[kind],x:40+(index%5)*12,y:40+(index%5)*22,width,height,visible:true,locked:false,opacity:1,
 ...(kind==='cardName'?{nameForms:{masculine:'NAZWA MĘSKA',feminine:'NAZWA ŻEŃSKA'},textStyle:{fontSize:18,align:'center' as const,fontFamily:'immortal' as const}}:{}),
 ...(kind==='trait'?{traitKey:'charisma' as const}:{}),
 ...(kind==='notableAspects'?{textStyle:{fontSize:9,align:'left' as const}}:{}),
 ...(kind==='staticText'?{text:'Tekst stały',textStyle:{fontSize:12,align:'left' as const,fontFamily:'immortal' as const}}:isCheckboxTrack(kind)?{heatPositions:checkboxIndices({kind}).map(i=>({x:defaultCheckboxStep(kind)*i,y:0,...(kind==='klanarchiaLifestyle'?{visualGroup:id,visualGroupName:componentNames[kind]}:{})})),groupId:crypto.randomUUID(),fieldIds:checkboxIndices({kind}).map(()=>crypto.randomUUID())}:{fieldId:crypto.randomUUID()}),
 ...(['aspect','language'].includes(kind)?{recordId:null}:{}),...((kind==='aspects'||kind==='languages')?{aspectItems:[],aspectStyle:{...defaultAspectFlowStyle}}:{})};
}

export function componentParts(c:SheetComponent):{component:SheetComponent;heatIndex?:number}[]{return isCheckboxTrack(c.kind)?(c.heatPositions??checkboxIndices(c).map<NonNullable<SheetComponent['heatPositions']>[number]>(i=>({x:defaultCheckboxStep(c.kind)*i,y:0}))).map((p,heatIndex)=>({component:{...c,x:c.x+p.x,y:c.y+p.y,width:p.width??c.width,height:p.height??c.height,visualGroup:p.visualGroup,visualGroupName:p.visualGroupName},heatIndex})):[{component:c}];}

export const matchesSheetVariant=(c:SheetComponent,variantId?:string|null)=>!c.variantId||c.variantId===variantId;
export function activeSheetComponents(sheet:Sheet,variantId?:string|null){const layers=new Set(sheet.layers.filter(l=>l.visible).map(l=>l.id));return sheet.components.filter(c=>c.visible&&layers.has(c.layerId)&&matchesSheetVariant(c,variantId));}

export function isCheckboxTrack(kind:ComponentKind|undefined){return kind==='heat'||kind==='darkInstinct'||kind==='aspectUses'||kind==='experience'||kind==='threat'||kind==='klanarchiaGoalProgress'||kind==='klanarchiaGlory'||kind==='klanarchiaShameTrack'||kind==='klanarchiaFavours'||kind==='klanarchiaLifestyle';}
export function checkboxIndices(c:Pick<SheetComponent,'kind'>&{fieldIds?:string[]}){return Array.from({length:c.fieldIds?.length??(c.kind==='klanarchiaFavours'?6:['experience','threat','klanarchiaGoalProgress','klanarchiaGlory','klanarchiaShameTrack'].includes(c.kind)?5:3)},(_,i)=>i);}
export function checkboxLabel(c:SheetComponent,index:number){if(c.kind==='klanarchiaLifestyle')return ['Klan osiadły','Klan wędrowny','Włóczęga'][index]??String(index+1);if(['klanarchiaGoalProgress','klanarchiaGlory','klanarchiaShameTrack','klanarchiaFavours'].includes(c.kind))return String(index+1);return (c.kind==='heat'?'Żar':c.kind==='aspectUses'?'Użycie':c.name)+' '+(index+1);}
export function isNumberField(kind:ComponentKind|undefined){return kind==='resources'||kind==='advantageTokens'||kind==='trait'||kind==='klanarchiaHeat'||kind==='klanarchiaStatus';}
export function isTextField(kind:ComponentKind|undefined){return kind==='cardName'||kind==='text'||kind==='characterName'||kind==='clan'||kind==='klanarchiaName'||kind==='klanarchiaShame'||isMultilineText(kind);}

export function isMultilineText(kind:ComponentKind|undefined){return kind==='staticText'||kind==='scar'||kind==='clanRelations'||kind==='notableAspects'||kind==='klanarchiaBond'||kind==='klanarchiaGoal'||kind==='klanarchiaShame'||kind==='klanarchiaTitles'||kind==='klanarchiaPopulation';}

export function cloneSheetComponent(source:SheetComponent):SheetComponent{
 const copy=structuredClone(source);copy.id=crypto.randomUUID();copy.name=(source.name+' (kopia)').slice(0,120);
 if(copy.fieldId)copy.fieldId=crypto.randomUUID();if(copy.fieldIds)copy.fieldIds=copy.fieldIds.map(()=>crypto.randomUUID());if(copy.groupId)copy.groupId=crypto.randomUUID();
 delete copy.visualGroup;delete copy.visualGroupName;delete copy.pairedCheckboxId;
 for(const part of copy.heatPositions??[]){delete part.visualGroup;delete part.visualGroupName;}
 if(copy.kind==='klanarchiaLifestyle')for(const part of copy.heatPositions??[]){part.visualGroup=copy.id;part.visualGroupName=componentNames[copy.kind];}
 if(copy.aspectItems)copy.aspectItems=copy.aspectItems.map(item=>({...item,fieldId:crypto.randomUUID()}));
 return copy;
}

export function isTalentSlot(kind:ComponentKind|undefined){return kind==='talent'||kind==='darkGift';}

export function numberFieldLimits(kind:ComponentKind){return {min:kind==='trait'?1:0,max:kind==='advantageTokens'?3:['klanarchiaHeat','klanarchiaStatus'].includes(kind)?10:9,hideZero:kind==='advantageTokens'||kind==='klanarchiaHeat'||kind==='klanarchiaStatus'};}
export function validNumberInput(value:string,min:number,max:number){return value===''||/^(0|[1-9]\d*)$/.test(value)&&Number(value)>=min&&Number(value)<=max;}

export function defaultCheckboxStep(kind:ComponentKind){return ['klanarchiaGoalProgress','klanarchiaGlory','klanarchiaShameTrack','klanarchiaFavours','klanarchiaLifestyle'].includes(kind)?9.7:kind==='darkInstinct'?28:22;}
