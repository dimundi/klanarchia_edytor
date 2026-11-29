import SheetVariantsPanel from './SheetVariantsPanel';
import {useEffect,useRef,useState,type PointerEvent as ReactPointerEvent} from 'react';
import {request} from './editor-api';
import PrivateSheetImage from './PrivateSheetImage';
import SheetAssetPicker from './SheetAssetPicker';
import TalentLayoutDialog from './TalentLayoutDialog';
import type {ImageAsset} from './sheet-template-model';
import {matchesSheetVariant,defaultAspectFlowStyle,componentParts,emptySheet,fitImage,originalImageSize,placeOriginalImage,makeComponent,componentNames,pageWidth as width,pageHeight as height,type ComponentKind,type SheetComponent,type SheetItem as Item,type Sheet,type Layer} from './sheet-template-model';
import AspectFlow,{AspectStyleContext} from './AspectFlow';
import {usePalette} from './palette';
import SheetAlignmentTools from './SheetAlignmentTools';
import {alignBoxes,type AlignmentAction} from './sheet-alignment';
import './sheet-template.css';

type Selection={kind:'layer'|'component'|'group';id:string}|null;
type Target={id:string;heatIndex?:number};
const targetKey=(t:Target)=>t.id+':'+(t.heatIndex??'');
type Drag={targets:Target[];heatIndex?:number;id:string;pointer:number;startX:number;startY:number;before:Item;component:SheetComponent;moved:boolean;scale:number};
type Source={id:number;name:string};
type Guide={id:string;direction:'vertical'|'horizontal';position:number;hidden?:boolean;locked?:boolean};
const mm=72/25.4;
const round=(n:number)=>Math.round(n*100)/100;
const clamp=(n:number,min:number,max:number)=>Math.min(max,Math.max(min,n));
function TreeCheck({label,members,targets,disabled,onChange}:{label:string;members:Target[];targets:Target[];disabled:boolean;onChange:(checked:boolean)=>void}){
 const input=useRef<HTMLInputElement>(null),count=members.filter(m=>targets.some(t=>targetKey(t)===targetKey(m))).length;
 useEffect(()=>{if(input.current)input.current.indeterminate=count>0&&count<members.length;},[count,members.length]);
 return <input ref={input} className="ks-tree-check" type="checkbox" aria-label={label} checked={members.length>0&&count===members.length} disabled={disabled} onChange={e=>onChange(e.target.checked)}/>;
}
function ComponentIcon({kind,active=false}:{kind:'up'|'down'|'trash'|'eye'|'lock';active?:boolean}){
 return <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{kind==='up'?<path d="M12 20V4m-6 6 6-6 6 6"/>:kind==='down'?<path d="M12 4v16m-6-6 6 6 6-6"/>:kind==='trash'?<><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></>:kind==='eye'?<><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>{!active&&<path d="m3 3 18 18"/>}</>:<><rect x="5" y="10" width="14" height="11" rx="2"/><path d={active?'M8 10V7a4 4 0 0 1 8 0v3':'M8 10V7a4 4 0 0 1 8 0'}/></>}</svg>;
}
function Pencil(){return <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m16 3 5 5-12 12-6 1 1-6Z M13 6l5 5"/></svg>;}
function NumberInput({label,value,disabled,onChange}:{label:string;value:number;disabled:boolean;onChange:(value:number)=>void}){
 const [draft,setDraft]=useState(String(round(value)));useEffect(()=>setDraft(String(round(value))),[value]);
 return <label>{label}<input type="number" step="0.1" value={draft} disabled={disabled} onChange={e=>setDraft(e.target.value)} onBlur={()=>{const n=Number(draft);if(draft.trim()&&Number.isFinite(n))onChange(n);else setDraft(String(round(value)));}} onKeyDown={e=>{if(e.key==='Enter')e.currentTarget.blur();}}/></label>;
}
function ComponentContent({c,item}:{c:SheetComponent;item:Item}){
 if(c.kind==='aspects')return <AspectFlow component={c}/>;
 if(c.kind==='image')return <PrivateSheetImage id={c.imageId!}/>;
 if(['heat','aspectUses','checkbox','language'].includes(c.kind))return <div className="ks-checkbox-placeholder" aria-hidden="true"/>;
 if(c.kind==='aspect')return <svg viewBox="0 0 14 14" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true"><rect x=".5" y=".5" width="13" height="13" fill="#d0ab3c12" stroke="#a27d30" strokeWidth="1"/></svg>;
 return <div className="ks-placeholder">{componentNames[c.kind]}</div>;
}
function SheetThumbnail({item}:{item:Item}){
 return <div className="ks-thumbnail">{item.template.layers.filter(l=>l.visible).flatMap(l=>item.template.components.filter(c=>c.layerId===l.id&&c.visible).flatMap(c=>componentParts(c)).map(({component:c,heatIndex})=><div key={c.id+'-'+heatIndex} className="ks-preview-component" style={{left:c.x/width*100+'%',top:c.y/height*100+'%',width:c.width/width*100+'%',height:c.height/height*100+'%',opacity:c.opacity}}><ComponentContent c={c} item={item}/></div>))}</div>;
}
export default function SheetTemplateCreator({active,canManage,language}:{language:'pl'|'en';active:boolean;canManage:boolean}) {
 const palette=usePalette(language);
 const [items,setItems]=useState<Item[]>([]),[item,setItem]=useState<Item|null>(null),[saved,setSaved]=useState('');
 const [busy,setBusy]=useState(false),[loading,setLoading]=useState(false),[error,setError]=useState('');
 const [zoom,setZoom]=useState<number|null>(null),[fit,setFit]=useState(.65),[selection,setSelection]=useState<Selection>(null),[activeLayerId,setActiveLayerId]=useState(''),[collapsed,setCollapsed]=useState<string[]>([]),[menuOpen,setMenuOpen]=useState(false);
 const [past,setPast]=useState<Item[]>([]),[future,setFuture]=useState<Item[]>([]),[nameMode,setNameMode]=useState<'create'|'rename'|null>(null),[nameDraft,setNameDraft]=useState('');
 const [targets,setTargets]=useState<Target[]>([]);
 const [heatIndex,setHeatIndex]=useState(0);
 const [dimensionLinks,setDimensionLinks]=useState<Record<string,boolean>>({});
 const [configOpen,setConfigOpen]=useState(false),[configTab,setConfigTab]=useState<'layout'|'variants'>('layout');
 const [variantPreview,setVariantPreview]=useState<string|null>(null),[variantMenuOpen,setVariantMenuOpen]=useState(false);
 const variantMenu=useRef<HTMLDivElement>(null),variantTrigger=useRef<HTMLButtonElement>(null);
 const [configMenuOpen,setConfigMenuOpen]=useState(false);
 const configMenu=useRef<HTMLDivElement>(null),configTrigger=useRef<HTMLButtonElement>(null);
 const configDialog=useRef<HTMLDialogElement>(null);
 const [guides,setGuides]=useState(true);
 const [margins,setMargins]=useState({left:10,right:10,top:10,bottom:10});
 const [guideLines,setGuideLines]=useState<Guide[]>([{id:'center-v',direction:'vertical',position:105},{id:'center-h',direction:'horizontal',position:148.5}]);
 const [sources,setSources]=useState<Source[]>([]),[sourceError,setSourceError]=useState('');
 const [talentLayer,setTalentLayer]=useState<string|null>(null);
 const [assetPicker,setAssetPicker]=useState<{mode:'add'|'replace';layerId:string;target?:string}|null>(null);
 const guideDrag=useRef<{id:string;pointer:number;start:number;position:number;direction:Guide['direction'];pixelsPerMm:number}|null>(null);
 const stage=useRef<HTMLDivElement>(null),dialog=useRef<HTMLDialogElement>(null),menu=useRef<HTMLDivElement>(null),saving=useRef(false),loaded=useRef(false),drag=useRef<Drag|null>(null),current=useRef(item);
 current.current=item;
 const variantPreviewLabel=variantPreview===null?'Pokaż wariant':item?.template.variants?.find(v=>v.id===variantPreview)?.name??'Pokaż wariant';
 const dirty=!!item&&JSON.stringify(item.template)!==saved,scale=zoom??fit,editable=canManage&&!busy;
 const selected=selection?.kind==='component'?item?.template.components.find(c=>c.id===selection.id):undefined;
 const dimensionKey=selected?selected.id+((selected.kind==='heat'||selected.kind==='aspectUses')?':'+heatIndex:''):'';
 const dimensionsLinked=dimensionLinks[dimensionKey]??(selected?.kind!=='aspects');
 const selectedLayer=selection?.kind==='layer'?item?.template.layers.find(l=>l.id===selection.id):undefined;
 const activeLayer=item?.template.layers.find(l=>l.id===activeLayerId)??item?.template.layers.at(-1);
 const componentLayer=selected&&item?.template.layers.find(l=>l.id===selected.layerId);
 const geometryEditable=editable&&!!selected&&!selected.locked&&!componentLayer?.locked;
 const canAdd=editable&&!!activeLayer&&!activeLayer.locked;
 function change(update:(old:Item)=>Item){if(!editable||!current.current)return;const old=current.current,next=update(old);if(JSON.stringify(next.template)===JSON.stringify(old.template))return;setPast(p=>[...p.slice(-99),old]);setFuture([]);current.current=next;setItem(next);}
 function patch(value:Partial<Sheet>){change(old=>({...old,template:{...old.template,...value}}));}
 function updateComponent(id:string,value:Partial<SheetComponent>){change(old=>({...old,template:{...old.template,components:old.template.components.map(c=>c.id===id?{...c,...value}:c)}}));}
 function updateLayer(id:string,value:Partial<Layer>){change(old=>({...old,template:{...old.template,layers:old.template.layers.map(l=>l.id===id?{...l,...value}:l)}}));}
 function selectComponent(c:SheetComponent,index=0,additive=false,keep=false){
  const target:Target={id:c.id,...((c.kind==='heat'||c.kind==='aspectUses')?{heatIndex:index}:{})};
  const members=[target];
  const already=targets.some(t=>targetKey(t)===targetKey(target));
  const next=additive?(members.every(m=>targets.some(t=>targetKey(t)===targetKey(m)))?targets.filter(t=>!members.some(m=>targetKey(m)===targetKey(t))):[...targets,...members.filter(m=>!targets.some(t=>targetKey(t)===targetKey(m)))]):keep&&already?targets:members;
  const primary=next.find(t=>targetKey(t)===targetKey(target))??next.at(-1);setTargets(next);setHeatIndex(primary?.heatIndex??0);setSelection(primary?{kind:'component',id:primary.id}:null);setActiveLayerId(current.current?.template.components.find(v=>v.id===primary?.id)?.layerId??c.layerId);return next;
 }
 function checkTargets(members:Target[],checked:boolean){
  const next=checked?[...targets,...members.filter(m=>!targets.some(t=>targetKey(t)===targetKey(m)))]:targets.filter(t=>!members.some(m=>targetKey(m)===targetKey(t)));
  const primary=checked?members[0]:next.at(-1);setTargets(next);setSelection(primary?{kind:'component',id:primary.id}:null);setHeatIndex(primary?.heatIndex??0);
  const c=current.current?.template.components.find(c=>c.id===primary?.id);if(c)setActiveLayerId(c.layerId);
 }
 function selectGroup(id:string){
  const members=(current.current?.template.components??[]).flatMap(c=>componentParts(c)).filter(p=>p.component.visualGroup===id);
  if(!members.length)return;
  setTargets(members.map(p=>({id:p.component.id,heatIndex:p.heatIndex})));setSelection({kind:'group',id});setHeatIndex(members[0].heatIndex??0);setActiveLayerId(members[0].component.layerId);
 }
 const inspectedGroup=selection?.kind==='group'?{id:selection.id,members:(item?.template.components??[]).flatMap(c=>componentParts(c)).filter(p=>p.component.visualGroup===selection.id)}:undefined;
 const groupOrder=[...new Set((item?.template.components??[]).flatMap(c=>componentParts(c)).map(p=>p.component.visualGroup).filter(Boolean))];
 const inspectedGroupName=inspectedGroup?.members.find(p=>p.component.visualGroupName)?.component.visualGroupName??('Grupa '+(groupOrder.indexOf(inspectedGroup?.id)+1));
 const visibleParts=(item?.template.components??[]).flatMap(c=>componentParts(c)).filter(p=>p.component.visible&&(variantPreview===null||matchesSheetVariant(p.component,variantPreview))&&item?.template.layers.find(l=>l.id===p.component.layerId)?.visible);
 const picked=visibleParts.filter(p=>targets.some(t=>targetKey(t)===targetKey({id:p.component.id,heatIndex:p.heatIndex})));
 const canMoveSelection=editable&&picked.length===targets.length&&picked.every(p=>!p.component.locked&&!item?.template.layers.find(l=>l.id===p.component.layerId)?.locked);
 function renameGroup(name:string){if(!inspectedGroup)return;const id=inspectedGroup.id;change(old=>({...old,template:{...old.template,components:old.template.components.map(c=>(c.kind==='heat'||c.kind==='aspectUses')?{...c,heatPositions:c.heatPositions!.map(p=>p.visualGroup===id?{...p,visualGroupName:name||undefined}:p)}:c.visualGroup===id?{...c,visualGroupName:name||undefined}:c)}}));}
 function setVisualGroup(group?:string){if(!canMoveSelection)return;if(selection?.kind==='group')setSelection(group?{kind:'group',id:group}:null);change(old=>({...old,template:{...old.template,components:old.template.components.map(c=>(c.kind==='heat'||c.kind==='aspectUses')?{...c,heatPositions:c.heatPositions!.map((p,index)=>targets.some(t=>t.id===c.id&&t.heatIndex===index)?{...p,visualGroup:group,visualGroupName:undefined}:p)}:targets.some(t=>t.id===c.id)?{...c,visualGroup:group,visualGroupName:undefined}:c)}}));}
 function removeLayoutGroup(id:string){
  const old=current.current;if(!editable||!old)return;
  const components=old.template.components.filter(c=>componentParts(c).some(p=>p.component.visualGroup===id));
  if(!components.length||components.some(c=>c.locked||old.template.layers.find(l=>l.id===c.layerId)?.locked))return;
  const partialHeat=components.some(c=>(c.kind==='heat'||c.kind==='aspectUses')&&c.heatPositions!.some(p=>p.visualGroup!==id));
  const text='Usunąć całą grupę wraz z jej elementami?'+(partialHeat?' Grupa zawiera część zestawu trzech checkboxów — usunięty zostanie cały zestaw.':'');
  if(!window.confirm(text))return;
  const ids=new Set(components.map(c=>c.id));patch({components:old.template.components.filter(c=>!ids.has(c.id))});setTargets([]);setSelection(null);
 }
 const selectedGroup=picked.length>0&&picked[0].component.visualGroup&&picked.every(p=>p.component.visualGroup===picked[0].component.visualGroup)?picked[0].component.visualGroup:undefined;
 function applyAlignment(action:AlignmentAction){
  if(!canMoveSelection||picked.length<2)return;
  const boxes=picked.map(p=>({...p.component,key:targetKey({id:p.component.id,heatIndex:p.heatIndex})}));
  const positions=alignBoxes(boxes,action);
  if(positions.some(p=>!Number.isFinite(p.x)||!Number.isFinite(p.y)||p.x < -2000||p.x>2000||p.y < -2000||p.y>2000)){setError('Wybrany odstęp przeniósłby elementy poza obszar roboczy.');return;}
  const byKey=new Map(positions.map(p=>[p.key,p]));setError('');
  change(old=>({...old,template:{...old.template,components:old.template.components.map(c=>{
   if((c.kind==='heat'||c.kind==='aspectUses'))return {...c,heatPositions:c.heatPositions!.map((p,index)=>{const next=byKey.get(targetKey({id:c.id,heatIndex:index}));return next?{...p,x:round(next.x-c.x),y:round(next.y-c.y)}:p;})};
   const next=byKey.get(targetKey({id:c.id}));return next?{...c,x:round(next.x),y:round(next.y)}:c;
  })}}));
 }
 const wholeGroupSelected=!!selectedGroup&&(item?.template.components??[]).flatMap(c=>componentParts(c)).filter(p=>p.component.visualGroup===selectedGroup).every(p=>targets.some(t=>targetKey(t)===targetKey({id:p.component.id,heatIndex:p.heatIndex})));
 function movedSelection(old:Item,members:Target[],dx:number,dy:number):Item{
  const parts=old.template.components.flatMap(c=>componentParts(c)).filter(p=>members.some(t=>targetKey(t)===targetKey({id:p.component.id,heatIndex:p.heatIndex})));
  if(!parts.length)return old;
  dx=clamp(dx,Math.max(...parts.map(p=>-2000-p.component.x)),Math.min(...parts.map(p=>2000-p.component.x)));
  dy=clamp(dy,Math.max(...parts.map(p=>-2000-p.component.y)),Math.min(...parts.map(p=>2000-p.component.y)));
  return {...old,template:{...old.template,components:old.template.components.map(c=>(c.kind==='heat'||c.kind==='aspectUses')?{...c,heatPositions:c.heatPositions!.map((p,index)=>members.some(t=>t.id===c.id&&t.heatIndex===index)?{...p,x:round(p.x+dx),y:round(p.y+dy)}:p)}:members.some(t=>t.id===c.id)?{...c,x:round(c.x+dx),y:round(c.y+dy)}:c)}};
 }

 function history(undo:boolean){if(!editable||!item||drag.current)return;const source=undo?past:future,next=source.at(-1);if(!next)return;if(undo){setPast(source.slice(0,-1));setFuture(f=>[...f,item]);}else{setFuture(source.slice(0,-1));setPast(p=>[...p,item]);}setItem(next);current.current=next;}
 async function refresh(){setLoading(true);setError('');try{const result:Item[]=[];for(let page=1;;page++){const r=await request<{items:Item[];hasMore:boolean}>('sheet-templates?page='+page);result.push(...r.items);if(!r.hasMore)break;}setItems(result);loaded.current=true;}catch(e){setError((e as Error).message);}finally{setLoading(false);}}
 useEffect(()=>{if(active&&!loaded.current)void refresh();},[active]);
 useEffect(()=>{const warn=(e:BeforeUnloadEvent)=>{if(dirty){e.preventDefault();e.returnValue='';}};window.addEventListener('beforeunload',warn);return()=>window.removeEventListener('beforeunload',warn);},[dirty]);
 useEffect(()=>{if(!active||!item||!stage.current)return;const canvas=stage.current.parentElement!;let frame=0;const resize=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const available=Math.max(180,Math.min(window.innerHeight-32,window.innerHeight-canvas.getBoundingClientRect().top-16));canvas.style.height=available+'px';});};const observer=new ResizeObserver(resize);observer.observe(canvas);const toolbar=canvas.closest('.ks-sheet')?.querySelector('.ks-toolbar');if(toolbar)observer.observe(toolbar);window.addEventListener('resize',resize);window.addEventListener('scroll',resize,{passive:true});resize();return()=>{cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener('resize',resize);window.removeEventListener('scroll',resize);canvas.style.removeProperty('height');};},[active,!!item]);
 useEffect(()=>{if(!active||!item||!stage.current)return;const element=stage.current;const observer=new ResizeObserver(()=>setFit(Math.min(1,Math.max(.15,Math.min((element.clientWidth-48)/width,(element.clientHeight-48)/height)))));observer.observe(element);return()=>observer.disconnect();},[active,!!item]);
 useEffect(()=>{if(variantPreview!==null&&!item?.template.variants?.some(v=>v.id===variantPreview))setVariantPreview(null);},[item?.template.variants,variantPreview]);
 useEffect(()=>{if(!variantMenuOpen)return;variantMenu.current?.querySelector<HTMLButtonElement>('[role=menuitemradio]')?.focus();const close=(e:MouseEvent)=>{if(!variantMenu.current?.contains(e.target as Node))setVariantMenuOpen(false);};const escape=(e:KeyboardEvent)=>{if(e.key==='Escape'){e.preventDefault();setVariantMenuOpen(false);variantTrigger.current?.focus();}};document.addEventListener('mousedown',close);document.addEventListener('keydown',escape);return()=>{document.removeEventListener('mousedown',close);document.removeEventListener('keydown',escape);};},[variantMenuOpen]);
 useEffect(()=>{if(!configMenuOpen)return;configMenu.current?.querySelector<HTMLButtonElement>('[role=menuitem]')?.focus();const close=(e:MouseEvent)=>{if(!configMenu.current?.contains(e.target as Node))setConfigMenuOpen(false);};const escape=(e:KeyboardEvent)=>{if(e.key==='Escape'){e.preventDefault();setConfigMenuOpen(false);configTrigger.current?.focus();}};document.addEventListener('mousedown',close);document.addEventListener('keydown',escape);return()=>{document.removeEventListener('mousedown',close);document.removeEventListener('keydown',escape);};},[configMenuOpen]);
 useEffect(()=>{if(configOpen)configDialog.current?.showModal();else configDialog.current?.close();},[configOpen]);
 useEffect(()=>{if(nameMode)dialog.current?.showModal();else if(dialog.current?.open)dialog.current.close();},[nameMode]);
 useEffect(()=>{if(!menuOpen)return;const close=(e:MouseEvent)=>{if(!menu.current?.contains(e.target as Node))setMenuOpen(false);};const escape=(e:KeyboardEvent)=>{if(e.key==='Escape')setMenuOpen(false);};document.addEventListener('mousedown',close);document.addEventListener('keydown',escape);return()=>{document.removeEventListener('mousedown',close);document.removeEventListener('keydown',escape);};},[menuOpen]);
 useEffect(()=>{
  let alive=true;setSources([]);setSourceError('');if(!active||!selected||!['aspect','language'].includes(selected.kind))return;
  const task=selected.kind==='language'?request<{items:Source[]}>('world-languages').then(r=>r.items):Promise.all(['soldaci','mechanisci','hanza','rytualisci'].map(f=>request<{items:Source[]}>('aspects/factions/'+f+'?language='+language).then(r=>r.items.map(v=>({...v,name:v.name+' · '+f}))))).then(groups=>groups.flat());
  task.then(v=>{if(alive)setSources(v);}).catch(e=>{if(alive)setSourceError((e as Error).message);});return()=>{alive=false;};
 },[active,selected?.kind,language]);
 useEffect(()=>{const open=(event:Event)=>{if(!backToTemplates())event.preventDefault();};window.addEventListener('ke:open-sheet-library',open);return()=>window.removeEventListener('ke:open-sheet-library',open);},[dirty,busy]);
 function backToTemplates(){
  if(busy)return false;
  if(!current.current)return true;
  if(dirty&&!window.confirm('Wrócić do listy szablonów i porzucić niezapisane zmiany?'))return false;
  setItem(null);current.current=null;setSaved('');setTargets([]);setSelection(null);setActiveLayerId('');setPast([]);setFuture([]);setMenuOpen(false);setError('');void refresh();return true;
 }
 function show(next:Item){let remembered:string|null=null;try{const id=localStorage.getItem('ke-template-variant:'+next.id);if(next.template.variants?.some(v=>v.id===id))remembered=id;}catch{}setVariantPreview(remembered);setVariantMenuOpen(false);setTargets([]);setItem(next);current.current=next;setSaved(JSON.stringify(next.template));setActiveLayerId(next.template.layers.at(-1)!.id);setSelection({kind:'layer',id:next.template.layers.at(-1)!.id});setPast([]);setFuture([]);setError('');setZoom(null);setCollapsed([...next.template.layers.map(l=>l.id),...next.template.components.map(c=>'component-'+c.id),...next.template.components.flatMap(c=>componentParts(c)).flatMap(p=>p.component.visualGroup?['group-'+p.component.visualGroup]:[])]);setMenuOpen(false);}
 async function open(id:string){setBusy(true);setError('');try{show(await request<Item>('sheet-templates/'+id));}catch(e){setError((e as Error).message);}finally{setBusy(false);}}
 async function save(){if(!item||!editable||saving.current)return;saving.current=true;setBusy(true);setError('');try{const result=await request<Item>('sheet-templates/'+item.id,'PUT',{revision:item.revision,template:item.template});setItem(result);current.current=result;setSaved(JSON.stringify(result.template));loaded.current=false;}catch(e){setError((e as Error).message);}finally{saving.current=false;setBusy(false);}}
 function confirmName(){const name=nameDraft.trim();if(!name)return;if(nameMode==='create'){show(emptySheet(name));setSaved('');}else patch({name});setNameMode(null);}
 function addLayer(){if(!editable||!item||item.template.layers.length>=30)return;const layer={id:crypto.randomUUID(),name:'Warstwa '+(item.template.layers.length+1),visible:true,locked:false};patch({layers:[...item.template.layers,layer]});setActiveLayerId(layer.id);setSelection({kind:'layer',id:layer.id});}
 function addComponent(kind:ComponentKind){setMenuOpen(false);if(kind==='checkbox')return;if(!canAdd||!item||!activeLayer)return;if(item.template.components.length>=500){setError('Szablon może zawierać do 500 komponentów.');return;}if(kind==='talent'){setTalentLayer(activeLayer.id);return;}if(kind==='image'){setAssetPicker({mode:'add',layerId:activeLayer.id});return;}const component=makeComponent(kind,activeLayer.id,item.template.components.length);patch({components:[...item.template.components,component]});setCollapsed(c=>c.filter(id=>id!==activeLayer.id));selectComponent(component);}
 function addTalents(count:number,rows:number,columns:number){
  const old=current.current,layer=old?.template.layers.find(l=>l.id===talentLayer);
  if(!editable||!old||!layer||layer.locked||!Number.isInteger(count)||count<1||count+old.template.components.length>500||rows*columns<count)return;
  const start=old.template.components.filter(c=>c.kind==='talent').length;
  const visualGroup=count>1?crypto.randomUUID():undefined;
  const originX=Math.max(0,Math.min(margins.left*mm,40,width-(Math.min(count,columns)*185.67))),originY=Math.max(0,Math.min(margins.top*mm,40,height-(Math.ceil(count/columns)*101.76)));
  const components=Array.from({length:count},(_,index)=>({...makeComponent('talent',layer.id,index),...(visualGroup?{visualGroup}:{}),name:'Miejsce na talent '+(start+index+1),x:originX+(index%columns)*185.67,y:originY+Math.floor(index/columns)*101.76}));
  patch({components:[...old.template.components,...components]});selectComponent(components[0]);setTargets(components.map(c=>({id:c.id})));setCollapsed(v=>v.filter(id=>id!==layer.id));setTalentLayer(null);
 }
 function chooseImage(image:ImageAsset){
  if(!assetPicker||!current.current||!editable)return;
  const {mode,layerId,target}=assetPicker;
  const component:SheetComponent={id:crypto.randomUUID(),layerId,kind:'image',name:(image.name??'Grafika').replace(/\.[^.]+$/,'').trim().slice(0,120)||'Grafika',imageId:image.id,...placeOriginalImage(image),visible:true,locked:false,opacity:1};
  change(old=>({...old,images:{...old.images,[image.id]:image},template:{...old.template,components:mode==='replace'?old.template.components.map(c=>c.id===target?{...c,imageId:image.id}:c):[...old.template.components,component]}}));
  if(mode==='add')selectComponent(component);setCollapsed(c=>c.filter(id=>id!==layerId));setAssetPicker(null);
 }
 function reorderLayer(id:string,direction:number){if(!item)return;const index=item.template.layers.findIndex(l=>l.id===id),to=index+direction;if(to<0||to>=item.template.layers.length)return;change(old=>{const layers=[...old.template.layers];[layers[index],layers[to]]=[layers[to],layers[index]];return {...old,template:{...old.template,layers}};});}
 function removeComponent(c:SheetComponent){
  if(!editable||c.locked||!current.current||current.current.template.layers.find(l=>l.id===c.layerId)?.locked)return;
  if(!window.confirm('Usunąć komponent „'+c.name+'”?'))return;
  patch({components:current.current.template.components.filter(v=>v.id!==c.id)});
  if(selection?.kind==='component'&&selection.id===c.id)setSelection({kind:'layer',id:c.layerId});
 }
 function reorderComponent(c:SheetComponent,direction:number){if(!item)return;const siblings=item.template.components.filter(v=>v.layerId===c.layerId),index=siblings.findIndex(v=>v.id===c.id),other=siblings[index+direction];if(!other)return;change(old=>{const components=[...old.template.components],a=components.findIndex(v=>v.id===c.id),b=components.findIndex(v=>v.id===other.id);[components[a],components[b]]=[components[b],components[a]];return {...old,template:{...old.template,components}};});}
 function renderTreeEntry(c:SheetComponent,children:SheetComponent[],layer:Layer,indices?:number[]){const position=children.findIndex(v=>v.id===c.id),disabled=!editable||c.locked||layer.locked,rowTargets:Target[]=(c.kind==='heat'||c.kind==='aspectUses')?(indices??[0,1,2]).map(heatIndex=>({id:c.id,heatIndex})):[{id:c.id}];return <div className="ks-tree-entry-block"><div key={c.id+'-'+indices?.join('-')} className={'ks-component-entry'+(targets.some(t=>t.id===c.id)?' ks-selected':'')} data-component-id={c.id}>{(c.kind==='heat'||c.kind==='aspectUses')?<button className="ks-tree-expander" aria-expanded={!collapsed.includes('component-'+c.id)} aria-label={(collapsed.includes('component-'+c.id)?'Rozwiń ':'Zwiń ')+c.name} onClick={()=>setCollapsed(v=>v.includes('component-'+c.id)?v.filter(id=>id!=='component-'+c.id):[...v,'component-'+c.id])}>{collapsed.includes('component-'+c.id)?'▸':'▾'}</button>:<span className="ks-tree-expander" aria-hidden="true"/>}<TreeCheck label={'Zaznacz komponent '+c.name} members={rowTargets} targets={targets} disabled={busy} onChange={checked=>checkTargets(rowTargets,checked)}/><button className="ks-component-row" aria-label={'Wybierz komponent '+c.name} title={c.name} disabled={busy} onClick={e=>selectComponent(c,indices?.[0]??0,e.shiftKey||e.ctrlKey||e.metaKey)}><span>{c.name}</span></button><div className="ks-component-tools">
    <button aria-label={'Przenieś wyżej: '+c.name} title="Wyżej" disabled={disabled||position===children.length-1} onClick={()=>reorderComponent(c,1)}><ComponentIcon kind="up"/></button><button aria-label={'Przenieś niżej: '+c.name} title="Niżej" disabled={disabled||position===0} onClick={()=>reorderComponent(c,-1)}><ComponentIcon kind="down"/></button><button aria-label={'Usuń komponent: '+c.name} title="Usuń komponent" disabled={disabled} onClick={()=>removeComponent(c)}><ComponentIcon kind="trash"/></button><button aria-label={(c.visible?'Ukryj':'Pokaż')+' komponent: '+c.name} title={c.visible?'Ukryj':'Pokaż'} disabled={disabled} onClick={()=>updateComponent(c.id,{visible:!c.visible})}><ComponentIcon kind="eye" active={c.visible}/></button><button aria-label={(c.locked?'Odblokuj':'Zablokuj')+' komponent: '+c.name} title={c.locked?'Odblokuj':'Zablokuj'} aria-pressed={c.locked} disabled={!editable||layer.locked} onClick={()=>updateComponent(c.id,{locked:!c.locked})}><ComponentIcon kind="lock" active={c.locked}/></button>
    </div></div>{(c.kind==='heat'||c.kind==='aspectUses')&&<>{!collapsed.includes('component-'+c.id)&&<div className="ks-heat-tree-parts">{(indices??[0,1,2]).map(i=><div key={i} className="ks-heat-tree-item"><TreeCheck label={'Zaznacz pole '+c.name+' '+(i+1)} members={[{id:c.id,heatIndex:i}]} targets={targets} disabled={busy} onChange={checked=>checkTargets([{id:c.id,heatIndex:i}],checked)}/><button aria-label={'Wybierz pole '+c.name+' '+(i+1)} aria-pressed={targets.some(t=>t.id===c.id&&t.heatIndex===i)} disabled={busy} onClick={e=>selectComponent(c,i,e.shiftKey||e.ctrlKey||e.metaKey)}>{c.name} {i+1}</button></div>)}</div>}</>}</div>;}
 function renderLayerEntries(children:SheetComponent[],layer:Layer){
  const entries=[...children].reverse().flatMap(c=>{
   if((c.kind!=='heat'&&c.kind!=='aspectUses'))return [{c,group:c.visualGroup,indices:undefined as number[]|undefined}];
   const groups=[...new Set(c.heatPositions!.map(p=>p.visualGroup))];
   return groups.map(group=>({c,group,indices:c.heatPositions!.map((p,i)=>p.visualGroup===group?i:-1).filter(i=>i>=0)}));
  });
  const groupIds=[...new Set((item?.template.components??[]).flatMap(c=>componentParts(c).map(p=>p.component.visualGroup)).filter((g):g is string=>!!g))],seen=new Set<string>();
  return entries.map((entry,index)=>{
   if(!entry.group)return <div key={entry.c.id+'-ungrouped'}>{renderTreeEntry(entry.c,children,layer,entry.indices)}</div>;
   if(seen.has(entry.group))return null;seen.add(entry.group);
   const id=entry.group,members=entries.filter(e=>e.group===id),closed=collapsed.includes('group-'+id),label=item!.template.components.flatMap(c=>componentParts(c)).find(p=>p.component.visualGroup===id&&p.component.visualGroupName)?.component.visualGroupName??'Grupa '+(groupIds.indexOf(id)+1);
   const count=members.reduce((n,m)=>n+(m.indices?.length??1),0),allMembers=(item?.template.components??[]).flatMap(c=>componentParts(c)).filter(p=>p.component.visualGroup===id),isSelected=allMembers.length>0&&allMembers.every(p=>targets.some(t=>targetKey(t)===targetKey({id:p.component.id,heatIndex:p.heatIndex})));
   return <div key={id} className="ks-tree-group" data-group-id={id}><div className={'ks-tree-group-heading'+(isSelected?' ks-group-selected':'')}><button aria-label={(closed?'Rozwiń ':'Zwiń ')+label} aria-expanded={!closed} onClick={()=>setCollapsed(v=>closed?v.filter(k=>k!=='group-'+id):[...v,'group-'+id])}>{closed?'▸':'▾'}</button><TreeCheck label={'Zaznacz '+label} members={allMembers.map(p=>({id:p.component.id,heatIndex:p.heatIndex}))} targets={targets} disabled={busy} onChange={checked=>checkTargets(allMembers.map(p=>({id:p.component.id,heatIndex:p.heatIndex})),checked)}/><button disabled={busy} onClick={()=>selectGroup(id)} aria-pressed={isSelected} aria-label={'Wybierz '+label}>{label}<small>{count}</small></button><button className="ks-delete-group" aria-label={'Usuń '+label} title="Usuń grupę z elementami" disabled={!editable||allMembers.some(p=>p.component.locked||item?.template.layers.find(l=>l.id===p.component.layerId)?.locked)} onClick={()=>removeLayoutGroup(id)}><ComponentIcon kind="trash"/></button></div>{!closed&&<div className="ks-tree-group-members">{members.map(m=><div key={m.c.id+'-'+index}>{renderTreeEntry(m.c,children,layer,m.indices)}</div>)}</div>}</div>;
  });
 }
 function setPosition(c:SheetComponent,x:number,y:number,index?:number){if((c.kind==='heat'||c.kind==='aspectUses')&&index!==undefined){updateComponent(c.id,{heatPositions:c.heatPositions!.map((p,i)=>i===index?{...p,x:x-(current.current?.template.components.find(v=>v.id===c.id)?.x??c.x),y:y-(current.current?.template.components.find(v=>v.id===c.id)?.y??c.y)}:p)});}else updateComponent(c.id,{x,y});}
 function resizeComponent(key:'width'|'height',value:number){
  if(!selected||!geometryEditable||selected.kind==='talent')return;
  const n=clamp(value,.1,2000),box=(selected.kind==='heat'||selected.kind==='aspectUses')?selected.heatPositions?.[heatIndex]:undefined;
  const w=box?.width??selected.width,h=box?.height??selected.height;
  const other=key==='width'?n*h/w:n*w/h;
  if(dimensionsLinked&&(other<.1||other>2000))return;
  const size=dimensionsLinked?{[key]:n,[key==='width'?'height':'width']:other}:{[key]:n};
  if((selected.kind==='heat'||selected.kind==='aspectUses'))updateComponent(selected.id,{heatPositions:selected.heatPositions!.map((p,i)=>i===heatIndex?{...p,...size}:p)});
  else updateComponent(selected.id,size);
 }

 function pointerDown(e:ReactPointerEvent<HTMLDivElement>,c:SheetComponent,part?:number){
  const layer=item?.template.layers.find(l=>l.id===c.layerId);if(!editable||c.locked||layer?.locked||e.button!==0)return;
  e.preventDefault();e.stopPropagation();const members=selectComponent(c,part??0,e.shiftKey||e.ctrlKey||e.metaKey,true);e.currentTarget.focus();
  if(e.shiftKey||e.ctrlKey||e.metaKey||!members.length)return;
  const parts=current.current!.template.components.flatMap(c=>componentParts(c)).filter(p=>members.some(t=>targetKey(t)===targetKey({id:p.component.id,heatIndex:p.heatIndex})));
  if(parts.some(p=>p.component.locked||!p.component.visible||current.current!.template.layers.some(l=>l.id===p.component.layerId&&(l.locked||!l.visible)))){selectComponent(c,part??0);return;}
  e.currentTarget.setPointerCapture(e.pointerId);drag.current={id:c.id,pointer:e.pointerId,startX:e.clientX,startY:e.clientY,before:current.current!,component:c,moved:false,scale,heatIndex:part,targets:members};
 }
 function pointerMove(e:ReactPointerEvent<HTMLDivElement>){const d=drag.current;if(!d||d.pointer!==e.pointerId)return;const dx=(e.clientX-d.startX)/d.scale,dy=(e.clientY-d.startY)/d.scale;if(!d.moved&&Math.abs(dx)+Math.abs(dy)<.5)return;d.moved=true;const next=movedSelection(d.before,d.targets,dx,dy);current.current=next;setItem(next);}
 function startGuideDrag(e:ReactPointerEvent<SVGPathElement>,line:Guide){
  if(line.locked||e.button!==0)return;
  const bounds=e.currentTarget.ownerSVGElement!.getBoundingClientRect();
  e.preventDefault();e.stopPropagation();e.currentTarget.setPointerCapture(e.pointerId);
  guideDrag.current={id:line.id,pointer:e.pointerId,start:line.direction==='vertical'?e.clientX:e.clientY,position:line.position,direction:line.direction,pixelsPerMm:line.direction==='vertical'?bounds.width/210:bounds.height/297};
 }
 function moveGuide(e:ReactPointerEvent<SVGPathElement>){
  const d=guideDrag.current;if(!d||d.pointer!==e.pointerId)return;
  const position=round(clamp(d.position+((d.direction==='vertical'?e.clientX:e.clientY)-d.start)/d.pixelsPerMm,0,d.direction==='vertical'?210:297));
  setGuideLines(v=>v.map(g=>g.id===d.id&&!g.locked?{...g,position}:g));
 }
 function endGuideDrag(){guideDrag.current=null;}
 function finishDrag(){const d=drag.current;drag.current=null;if(d?.moved){setPast(p=>[...p.slice(-99),d.before]);setFuture([]);}else if(d)selectComponent(d.component,d.heatIndex??0);}
 return <AspectStyleContext.Provider value={palette}><section className="ks-sheet ks-template-editor" aria-label="Szablony kart postaci">
  <header className={'ks-toolbar'+(item?' ks-template-toolbar':'')}>
   {item?<><div className="ks-template-title"><strong>{item.template.name}</strong>{canManage&&<button aria-label="Zmień nazwę szablonu" disabled={busy} onClick={()=>{setNameDraft(item.template.name);setNameMode('rename');}}><Pencil/></button>}</div>
   <div className="ks-zoom ks-template-zoom"><button aria-label="Pomniejsz" onClick={()=>setZoom(Math.max(.15,scale-.1))}>−</button><span>{Math.round(scale*100)}%</span><button aria-label="Powiększ" onClick={()=>setZoom(Math.min(3,scale+.1))}>+</button><button onClick={()=>setZoom(null)} aria-pressed={zoom===null}>Cała strona</button></div>
   <div className="ks-actions"><div className="ks-variant-preview" ref={variantMenu}><button ref={variantTrigger} className="ks-variant-preview-toggle" aria-label={variantPreviewLabel} aria-haspopup="menu" aria-expanded={variantMenuOpen} aria-pressed={variantPreview!==null} disabled={busy||!item.template.variants?.length} title={variantPreview===null?'Pokaż elementy wybranego wariantu':item.template.variants?.find(v=>v.id===variantPreview)?.name} onClick={()=>{setConfigMenuOpen(false);setVariantMenuOpen(v=>!v);}}>{variantPreviewLabel} ▾</button>{variantMenuOpen&&<div className="ks-variant-preview-options" role="menu" aria-label="Podgląd wariantu" onKeyDown={e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const buttons=Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('[role=menuitemradio]')),index=buttons.indexOf(document.activeElement as HTMLButtonElement);buttons[(index+(e.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length]?.focus();}}}>{[{id:null,name:'Wszystkie elementy'},...(item.template.variants??[])].map(v=><button key={v.id??'all'} role="menuitemradio" aria-checked={variantPreview===v.id} onClick={()=>{setVariantPreview(v.id);try{if(v.id)localStorage.setItem('ke-template-variant:'+item.id,v.id);else localStorage.removeItem('ke-template-variant:'+item.id);}catch{}setVariantMenuOpen(false);setTargets([]);setSelection(null);variantTrigger.current?.focus();}}>{v.name}</button>)}</div>}</div><button className="ks-history-icon" aria-label="Cofnij" title="Cofnij" disabled={!editable||!past.length} onClick={()=>history(true)}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5 4 10l5 5M4 10h9a6 6 0 0 1 0 12"/></svg></button><button className="ks-history-icon" aria-label="Ponów" title="Ponów" disabled={!editable||!future.length} onClick={()=>history(false)}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 5 5 5-5 5m5-5h-9a6 6 0 0 0 0 12"/></svg></button><div className={"ks-save-group"+(dirty?" ks-save-dirty":"")}>{canManage&&<button className="ks-primary" onClick={()=>void save()} disabled={busy||!dirty}>{busy?'Trwa operacja…':'Zapisz'}</button>}</div><div className="ks-config-menu" ref={configMenu}><button ref={configTrigger} className="ks-config-toggle" aria-label="Konfiguruj szablon" title="Konfiguruj" aria-haspopup="menu" aria-expanded={configMenuOpen} aria-controls="ks-config-menu" disabled={busy} onClick={()=>{setVariantMenuOpen(false);setConfigMenuOpen(v=>!v);}} onKeyDown={e=>{if(e.key==='ArrowDown'){e.preventDefault();setConfigMenuOpen(true);}}}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m10 3-.6 2.2-2 .9-2-.7-2 3.4 1.6 1.5v2.4l-1.6 1.5 2 3.4 2-.7 2 .9L10 20h4l.6-2.2 2-.9 2 .7 2-3.4-1.6-1.5v-2.4l1.6-1.5-2-3.4-2 .7-2-.9L14 3Z"/><circle cx="12" cy="11.5" r="3"/></svg></button>{configMenuOpen&&<div id="ks-config-menu" role="menu" aria-label="Konfiguracja szablonu" onKeyDown={e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const buttons=Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('[role=menuitem]')),index=buttons.indexOf(document.activeElement as HTMLButtonElement);buttons[(index+(e.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length]?.focus();}}}>{(['layout','variants'] as const).map(tab=><button key={tab} role="menuitem" onClick={()=>{setConfigTab(tab);setConfigMenuOpen(false);setConfigOpen(true);}}>{tab==='layout'?'Layout':'Warianty'}</button>)}</div>}</div></div></>:<><h2>Szablony kart postaci</h2>{canManage&&<button className="ks-primary" disabled={busy||loading} onClick={()=>{setNameDraft('');setNameMode('create');}}>Nowy szablon</button>}</>}
  </header>
  {talentLayer&&item&&<TalentLayoutDialog remaining={500-item.template.components.length} onAdd={addTalents} onClose={()=>setTalentLayer(null)}/>}
  {assetPicker&&<SheetAssetPicker onChoose={chooseImage} onClose={()=>setAssetPicker(null)}/>}
  <dialog className="ks-name-dialog" ref={dialog} onCancel={()=>setNameMode(null)}><form onSubmit={e=>{e.preventDefault();confirmName();}}><h3>{nameMode==='create'?'Nowy szablon':'Nazwa szablonu'}</h3><label>Nazwa szablonu<input autoFocus required maxLength={120} value={nameDraft} onChange={e=>setNameDraft(e.target.value)}/></label><div className="ks-actions"><button type="button" onClick={()=>setNameMode(null)}>Anuluj</button><button type="submit" className="ks-primary" disabled={!nameDraft.trim()}>{nameMode==='create'?'Utwórz':'Zatwierdź'}</button></div></form></dialog>
  <dialog className="ks-config-dialog" ref={configDialog} aria-labelledby="ks-config-title" onCancel={()=>setConfigOpen(false)} onClose={()=>configTrigger.current?.focus()}><header className="ks-panel-heading"><h2 id="ks-config-title">{configTab==='layout'?'Layout':'Warianty'}</h2><button aria-label="Zamknij konfigurację" onClick={()=>setConfigOpen(false)}>×</button></header>{item&&(configTab==='layout'?<div className="ks-config-layout">
    
    <h4>Marginesy</h4><div className="ks-geometry">{([{key:'left',label:'Lewy',max:210},{key:'right',label:'Prawy',max:210},{key:'top',label:'Górny',max:297},{key:'bottom',label:'Dolny',max:297}] as const).map(({key,label,max})=><NumberInput key={key} label={label+' (mm)'} value={margins[key]} disabled={false} onChange={value=>setMargins(v=>({...v,[key]:clamp(value,0,max)}))}/>)}</div>
    <div className="ks-layout-actions"><button onClick={()=>setGuides(v=>!v)}>{guides?'Schowaj prowadnice':'Pokaż prowadnice'}</button><button disabled={!guideLines.length} onClick={()=>setGuideLines([])}>Usuń prowadnice</button></div>
    {(['horizontal','vertical'] as const).map(direction=><div key={direction} className="ks-guide-group"><div className="ks-panel-heading"><h4>{direction==='horizontal'?'Prowadnice poziome':'Prowadnice pionowe'}</h4><button aria-label={direction==='horizontal'?'Dodaj prowadnicę poziomą':'Dodaj prowadnicę pionową'} onClick={()=>{setGuideLines(v=>[...v,{id:crypto.randomUUID(),direction,position:direction==='vertical'?105:148.5}]);setGuides(true);}}>+ Dodaj</button></div>
    <small>{direction==='horizontal'?'Pozycja od góry (mm)':'Pozycja od lewej (mm)'}</small>
    {guideLines.filter(line=>line.direction===direction).map((line,index)=><div key={line.id} className="ks-guide-row"><NumberInput label={'Pozycja '+(direction==='horizontal'?'poziomej':'pionowej')+' prowadnicy '+(index+1)+' (mm)'} value={line.position} disabled={!!line.locked} onChange={position=>setGuideLines(v=>v.map(g=>g.id===line.id&&!g.locked?{...g,position:clamp(position,0,direction==='vertical'?210:297)}:g))}/><button className="ks-guide-lock" aria-label={(line.locked?'Odblokuj':'Zablokuj')+' prowadnicę '+(direction==='horizontal'?'poziomą ':'pionową ')+(index+1)} aria-pressed={!!line.locked} title={line.locked?'Odblokuj pozycję':'Zablokuj pozycję'} onClick={()=>setGuideLines(v=>v.map(g=>g.id===line.id?{...g,locked:!g.locked}:g))}><svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="4" y="9" width="12" height="9" rx="1.5"/><path d={line.locked?'M6 9V6a4 4 0 0 1 8 0v3':'M6 9V6a4 4 0 0 1 8 0'}/><path d="M10 12v3"/></svg></button><button aria-label={(line.hidden?'Pokaż':'Schowaj')+' prowadnicę '+(direction==='horizontal'?'poziomą ':'pionową ')+(index+1)} onClick={()=>setGuideLines(v=>v.map(g=>g.id===line.id?{...g,hidden:!g.hidden}:g))}>{line.hidden?'Pokaż':'Schowaj'}</button><button aria-label={'Usuń prowadnicę '+(direction==='horizontal'?'poziomą ':'pionową ')+(index+1)} onClick={()=>setGuideLines(v=>v.filter(g=>g.id!==line.id))}>Usuń</button></div>)}
    </div>)}

   </div>:<SheetVariantsPanel sheet={item.template} disabled={!editable} onChange={patch}/>)}</dialog>
  {error&&<p className="ks-error" role="alert">{error}</p>}
  {!item?<>{loading?<p role="status">Wczytywanie…</p>:items.length===0?<div className="ks-empty">Brak szablonów.</div>:<div className="ks-library">{items.map(record=><button key={record.id} className="ks-card" disabled={busy} onClick={()=>void open(record.id)}><SheetThumbnail item={record}/><strong>{record.template.name}</strong><span>Wersja {record.revision}</span></button>)}</div>}</>:<div className="ks-workspace">
   <aside className="ks-properties ks-tree"><div className="ks-add-menu" ref={menu}><button aria-expanded={menuOpen} aria-controls="ks-component-menu" disabled={!canAdd} onClick={()=>setMenuOpen(v=>!v)}>Dodaj komponent ▾</button>{menuOpen&&<div id="ks-component-menu" role="menu">{(Object.keys(componentNames) as ComponentKind[]).filter(kind=>kind!=='checkbox'&&kind!=='aspect').map(kind=><button key={kind} role="menuitem" onClick={()=>addComponent(kind)}>{componentNames[kind]}</button>)}</div>}</div><div className="ks-panel-heading"><h3>Warstwy</h3>{canManage&&<button aria-label="Dodaj warstwę" disabled={!editable||item.template.layers.length>=30} onClick={addLayer}>+</button>}</div>
   {[...item.template.layers].reverse().map(layer=>{const index=item.template.layers.findIndex(l=>l.id===layer.id),children=item.template.components.filter(c=>c.layerId===layer.id),isClosed=collapsed.includes(layer.id);return <div key={layer.id} className={'ks-layer'+(activeLayer?.id===layer.id?' ks-active-layer':'')} data-layer-id={layer.id}>
    <div className="ks-layer-heading"><button className="ks-collapse" aria-label={(isClosed?'Rozwiń':'Zwiń')+' warstwę '+layer.name} aria-expanded={!isClosed} onClick={()=>setCollapsed(v=>isClosed?v.filter(id=>id!==layer.id):[...v,layer.id])}>{isClosed?'▸':'▾'}</button><button className="ks-layer-name" aria-label={'Wybierz warstwę '+layer.name} aria-pressed={selection?.kind==='layer'&&selection.id===layer.id} disabled={busy} onClick={()=>{setTargets([]);setActiveLayerId(layer.id);setSelection({kind:'layer',id:layer.id});}}>{layer.name}</button><button className="ks-icon-button" aria-label={(layer.visible?'Ukryj':'Pokaż')+' warstwę '+layer.name} disabled={!editable} onClick={()=>updateLayer(layer.id,{visible:!layer.visible})}>{layer.visible?'◉':'○'}</button><button className="ks-icon-button" aria-label={(layer.locked?'Odblokuj':'Zablokuj')+' warstwę '+layer.name} disabled={!editable} onClick={()=>updateLayer(layer.id,{locked:!layer.locked})}>{layer.locked?'▣':'□'}</button></div>
    {!isClosed&&<div className="ks-component-list">{children.length===0?<small className="ks-no-components">Pusta warstwa</small>:renderLayerEntries(children,layer)}</div>}
   </div>;})}</aside>
   <div className="ks-canvas"><div className="ks-stage" ref={stage}><div className="ks-paper" style={{width:width*scale,height:height*scale}} onPointerDown={e=>{if(e.target===e.currentTarget){setTargets([]);setSelection(null);}}}>
    {item.template.layers.filter(l=>l.visible).flatMap(layer=>item.template.components.filter(c=>c.layerId===layer.id&&c.visible&&(variantPreview===null||matchesSheetVariant(c,variantPreview))).flatMap(c=>componentParts(c)).map(({component:c,heatIndex:part})=><div key={c.id+'-'+part} role="button" aria-label={'Komponent na planszy: '+c.name+(part===undefined?'':' '+(part+1))} tabIndex={c.locked||layer.locked?-1:0} className={'ks-graphic'+(targets.some(t=>targetKey(t)===targetKey({id:c.id,heatIndex:part}))?' ks-graphic-selected':'')} data-component-id={c.id} style={{left:c.x*scale,top:c.y*scale,width:c.width*scale,height:c.height*scale,opacity:c.opacity,cursor:editable&&!c.locked&&!layer.locked?'move':'default',pointerEvents:c.locked||layer.locked?'none':'auto'}} onPointerDown={e=>pointerDown(e,c,part)} onPointerMove={pointerMove} onPointerUp={finishDrag} onPointerCancel={finishDrag} onLostPointerCapture={finishDrag} onKeyDown={e=>{if(!editable||c.locked||layer.locked)return;const d=e.shiftKey?10:1,delta:Record<string,[number,number]>={ArrowLeft:[-d,0],ArrowRight:[d,0],ArrowUp:[0,-d],ArrowDown:[0,d]};if(delta[e.key]){e.preventDefault();if(canMoveSelection)change(old=>movedSelection(old,targets,delta[e.key][0],delta[e.key][1]));}}}><ComponentContent c={c} item={item}/></div>))}
    {picked.length>1&&<div className="ks-selection-bounds" aria-hidden="true" style={{left:Math.min(...picked.map(p=>p.component.x))*scale,top:Math.min(...picked.map(p=>p.component.y))*scale,width:(Math.max(...picked.map(p=>p.component.x+p.component.width))-Math.min(...picked.map(p=>p.component.x)))*scale,height:(Math.max(...picked.map(p=>p.component.y+p.component.height))-Math.min(...picked.map(p=>p.component.y)))*scale}}/>}
    {<svg className="ks-guides" viewBox={`0 0 ${width} ${height}`} aria-hidden="true"><path className="ks-margin-guide" d={`M ${margins.left*mm} 0 V ${height} M ${width-margins.right*mm} 0 V ${height} M 0 ${margins.top*mm} H ${width} M 0 ${height-margins.bottom*mm} H ${width}`}/>{guides&&guideLines.filter(line=>!line.hidden).map(line=>{const path=line.direction==='vertical'?`M ${line.position*mm} 0 V ${height}`:`M 0 ${line.position*mm} H ${width}`;return <g key={line.id}><path className={'ks-custom-guide'+(line.locked?' ks-guide-locked':'')} d={path}/>{!line.locked&&<path className="ks-guide-hit" d={path} style={{cursor:line.direction==='vertical'?'ew-resize':'ns-resize'}} onPointerDown={e=>startGuideDrag(e,line)} onPointerMove={moveGuide} onPointerUp={endGuideDrag} onPointerCancel={endGuideDrag} onLostPointerCapture={endGuideDrag}/>}</g>;})}</svg>}
   </div></div><div className="ks-preview-alignment"><SheetAlignmentTools count={picked.length} disabled={!canMoveSelection} onApply={applyAlignment}/></div></div>
   <aside className="ks-properties ks-layer-properties"><div className="ks-inspector-toolbar" role="toolbar" aria-label="Układ i grupowanie">{picked.length>=2&&!wholeGroupSelected&&<button disabled={!canMoveSelection} onClick={()=>setVisualGroup(crypto.randomUUID())}>Zgrupuj</button>}{wholeGroupSelected&&<><button disabled={!canMoveSelection} onClick={()=>setVisualGroup()}>Rozgrupuj</button><button className="ks-delete-group" aria-label="Usuń zaznaczoną grupę" title="Usuń grupę z elementami" disabled={!canMoveSelection} onClick={()=>selectedGroup&&removeLayoutGroup(selectedGroup)}><ComponentIcon kind="trash"/></button></>}</div>{<><div className="ks-panel-heading"><h3>{inspectedGroup?'Grupa':selected?'Komponent':selectedLayer?'Warstwa':'Właściwości'}</h3>{selected&&canManage&&<button className="ks-component-delete" aria-label="Usuń zaznaczony komponent" title="Usuń komponent" disabled={!geometryEditable} onClick={()=>removeComponent(selected)}><ComponentIcon kind="trash"/></button>}</div>
   {inspectedGroup?<div className="ks-group-info"><label>Nazwa grupy<input maxLength={120} disabled={!editable} value={inspectedGroupName} onChange={e=>renameGroup(e.target.value)}/></label><p>Liczba elementów: {inspectedGroup.members.length}</p><ul>{inspectedGroup.members.map(({component:c,heatIndex})=><li key={c.id+':'+heatIndex}>{c.name}{heatIndex===undefined?'':' '+(heatIndex+1)}</li>)}</ul></div>:selected?<><fieldset disabled={!geometryEditable}><label>Nazwa komponentu<input maxLength={120} value={selected.name} onChange={e=>updateComponent(selected.id,{name:e.target.value})}/></label><label>Warstwa<select value={selected.layerId} onChange={e=>{updateComponent(selected.id,{layerId:e.target.value});setActiveLayerId(e.target.value);}}>{item.template.layers.map(l=><option key={l.id} value={l.id}>{l.name}</option>)}</select></label></fieldset>
    {(selected.kind==='heat'||selected.kind==='aspectUses')&&<div className="ks-heat-selector" role="group" aria-label={'Wybierz checkbox: '+selected.name}>{[0,1,2].map(i=><button key={i} aria-pressed={heatIndex===i} onClick={e=>selectComponent(selected,i,e.shiftKey||e.ctrlKey||e.metaKey)}>{selected.kind==='heat'?'Żar':'Użycie'} {i+1}</button>)}</div>}
    <div className="ks-geometry"><NumberInput label="X (pt)" value={selected.x+((selected.kind==='heat'||selected.kind==='aspectUses')?(selected.heatPositions?.[heatIndex].x??0):0)} disabled={!geometryEditable} onChange={x=>setPosition(selected,clamp(x,-2000,2000),selected.y+(selected.heatPositions?.[heatIndex].y??0),(selected.kind==='heat'||selected.kind==='aspectUses')?heatIndex:undefined)}/><NumberInput label="Y (pt)" value={selected.y+((selected.kind==='heat'||selected.kind==='aspectUses')?(selected.heatPositions?.[heatIndex].y??0):0)} disabled={!geometryEditable} onChange={y=>setPosition(selected,selected.x+(selected.heatPositions?.[heatIndex].x??0),clamp(y,-2000,2000),(selected.kind==='heat'||selected.kind==='aspectUses')?heatIndex:undefined)}/><div className={selected.kind!=='talent'?'ks-size-pair ks-size-linked-controls':'ks-size-pair'}><NumberInput label="Szerokość (pt)" value={(selected.kind==='heat'||selected.kind==='aspectUses')?(selected.heatPositions?.[heatIndex].width??selected.width):selected.width} disabled={!geometryEditable||selected.kind==='talent'} onChange={v=>resizeComponent('width',v)}/>{selected.kind!=='talent'&&<button className="ks-link-dimensions" aria-label="Zachowaj proporcje" aria-pressed={dimensionsLinked} title={dimensionsLinked?'Wymiary połączone — kliknij, aby skalować niezależnie':'Wymiary niezależne — kliknij, aby zachować proporcje'} disabled={!geometryEditable} onClick={()=>setDimensionLinks(v=>({...v,[dimensionKey]:!dimensionsLinked}))}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m10 13 4-4 M8 16l-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0 M16 8l1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0"/>{!dimensionsLinked&&<path d="m3 3 18 18"/>}</svg></button>}<NumberInput label="Wysokość (pt)" value={(selected.kind==='heat'||selected.kind==='aspectUses')?(selected.heatPositions?.[heatIndex].height??selected.height):selected.height} disabled={!geometryEditable||selected.kind==='talent'} onChange={v=>resizeComponent('height',v)}/></div></div>
    <NumberInput label="Krycie (%)" value={selected.opacity*100} disabled={!geometryEditable} onChange={v=>updateComponent(selected.id,{opacity:clamp(v,0,100)/100})}/>
    {selected.kind==='aspects'&&<><h4>Tekst aspektów</h4><small>Linux Libertine · automatyczne zawijanie</small><div className="ks-geometry">{([{key:'fontSize',label:'Rozmiar tekstu (pt)',min:4,max:72},{key:'lineHeight',label:'Interlinia (pt)',min:4,max:144},{key:'checkboxSize',label:'Checkbox (pt)',min:2,max:32},{key:'gap',label:'Odstęp aspektów (pt)',min:0,max:40}] as const).map(({key,label,min,max})=><NumberInput key={key} label={label} value={(selected.aspectStyle??defaultAspectFlowStyle)[key]} disabled={!geometryEditable} onChange={value=>updateComponent(selected.id,{aspectStyle:{...(selected.aspectStyle??defaultAspectFlowStyle),[key]:clamp(value,min,max)}})}/>)}</div><p>Przykładowy tekst służy tylko do podglądu składu. Właściwe aspekty wybierzesz w edytorze karty.</p></>}
    {['aspect','language'].includes(selected.kind)&&<label>Powiązanie z bazą<select disabled={!geometryEditable} value={selected.recordId??''} onChange={e=>updateComponent(selected.id,{recordId:e.target.value?Number(e.target.value):null})}><option value="">Wybierz rekord</option>{sources.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select>{sourceError&&<small role="alert">{sourceError}</small>}</label>}
    <div className="ks-property-actions">
    {selected.kind==='image'&&<><button disabled={!geometryEditable} onClick={()=>updateComponent(selected.id,originalImageSize(item.images[selected.imageId!]))}>Rozmiar oryginalny (300 DPI)</button><button disabled={!geometryEditable} onClick={()=>updateComponent(selected.id,fitImage(item.images[selected.imageId!]))}>Dopasuj do strony</button><button disabled={!geometryEditable} onClick={()=>{setAssetPicker({mode:'replace',layerId:selected.layerId,target:selected.id});}} title="PNG, JPG lub WebP; do 32 MB. Dla pełnej strony zalecane 2480 × 3508 px.">Zmień grafikę</button></>}
    </div>
    <div className="ks-component-variant"><label>Wariant elementu<select aria-label="Wariant elementu" disabled={!geometryEditable} value={selected.variantId??''} onChange={e=>updateComponent(selected.id,{variantId:e.target.value||undefined})}><option value="">Wspólny — wszystkie warianty</option>{(item.template.variants??[]).map(v=><option key={v.id} value={v.id}>{v.name}</option>)}</select></label></div>
   </>:selectedLayer?<><fieldset disabled={!editable}><label>Nazwa warstwy<input maxLength={120} value={selectedLayer.name} onChange={e=>updateLayer(selectedLayer.id,{name:e.target.value})}/></label></fieldset><div className="ks-property-actions"><button disabled={!editable} onClick={()=>updateLayer(selectedLayer.id,{visible:!selectedLayer.visible})}>{selectedLayer.visible?'Ukryj warstwę':'Pokaż warstwę'}</button><button disabled={!editable} onClick={()=>updateLayer(selectedLayer.id,{locked:!selectedLayer.locked})}>{selectedLayer.locked?'Odblokuj warstwę':'Zablokuj warstwę'}</button><div className="ks-actions"><button disabled={!editable} onClick={()=>reorderLayer(selectedLayer.id,1)}>Wyżej</button><button disabled={!editable} onClick={()=>reorderLayer(selectedLayer.id,-1)}>Niżej</button></div><button disabled={!editable||item.template.layers.length===1||selectedLayer.locked} onClick={()=>{patch({layers:item.template.layers.filter(l=>l.id!==selectedLayer.id),components:item.template.components.filter(c=>c.layerId!==selectedLayer.id)});setSelection(null);setActiveLayerId(item.template.layers.find(l=>l.id!==selectedLayer.id)!.id);}}>Usuń warstwę</button></div></>:null}
   </>}</aside>
  </div>}
 </section></AspectStyleContext.Provider>;
}
