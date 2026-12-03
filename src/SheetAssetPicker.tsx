import {useEffect,useRef,useState} from 'react';
import {request,uploadSheetBackground} from './editor-api';
import type {ImageAsset} from './sheet-template-model';
import PrivateSheetImage from './PrivateSheetImage';

type AssetPage={items:ImageAsset[];hasMore:boolean};
const libraryPages=new Map<string,{time:number;data:AssetPage}>();
export default function SheetAssetPicker({onChoose,onClose,canManage=true}:{canManage?:boolean;onChoose:(asset:ImageAsset)=>void;onClose:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null),file=useRef<HTMLInputElement>(null),uploading=useRef(false);
 const [items,setItems]=useState<ImageAsset[]>([]),[selected,setSelected]=useState<ImageAsset|null>(null);
 const [search,setSearch]=useState(''),[page,setPage]=useState(1),[hasMore,setHasMore]=useState(false),[refresh,setRefresh]=useState(0);
 const [loading,setLoading]=useState(true),[busy,setBusy]=useState(false),[error,setError]=useState('');
 useEffect(()=>{dialog.current?.showModal();},[]);
 useEffect(()=>{let alive=true;setLoading(true);setError('');const timer=setTimeout(()=>{
  const key=page+':'+search,cached=libraryPages.get(key);
  const result=cached&&Date.now()-cached.time<60000?Promise.resolve(cached.data):request<AssetPage>('sheet-assets?previews=1&page='+page+'&search='+encodeURIComponent(search)).then(data=>{libraryPages.set(key,{time:Date.now(),data});if(libraryPages.size>20)libraryPages.delete(libraryPages.keys().next().value!);return data;});
  result.then(r=>{if(alive){setItems(old=>page===1?r.items:[...old,...r.items.filter(v=>!old.some(o=>o.id===v.id))]);setHasMore(r.hasMore);}}).catch(e=>{if(alive)setError((e as Error).message);}).finally(()=>{if(alive)setLoading(false);});
 },200);return()=>{alive=false;clearTimeout(timer);};},[search,page,refresh]);
 async function upload(value:File){
  if(uploading.current)return;
  if(!['image/png','image/jpeg','image/webp'].includes(value.type)||value.size>32*1024*1024){setError('Wybierz PNG, JPG lub WebP, do 32 MB.');return;}
  uploading.current=true;setBusy(true);setError('');
  try{const asset=await uploadSheetBackground(value);libraryPages.clear();setSelected(asset);setSearch('');setPage(1);setRefresh(n=>n+1);}
  catch(e){setError((e as Error).message);}finally{uploading.current=false;setBusy(false);if(file.current)file.current.value='';}
 }
 async function remove(asset:ImageAsset){
  if(busy||!window.confirm('Usunąć grafikę „'+(asset.name??'Grafika')+'” z biblioteki?'))return;
  setBusy(true);setError('');
  try{await request('sheet-assets/'+asset.id,'DELETE');libraryPages.clear();setItems(v=>v.filter(a=>a.id!==asset.id));if(selected?.id===asset.id)setSelected(null);setPage(1);setRefresh(n=>n+1);}
  catch(e){setError((e as Error).message);}finally{setBusy(false);}
 }
 return <dialog ref={dialog} className="ks-asset-dialog" aria-labelledby="ks-asset-title" onCancel={e=>{e.preventDefault();if(!busy)onClose();}}>
  <header><h3 id="ks-asset-title">Biblioteka grafik</h3><button aria-label="Zamknij bibliotekę grafik" disabled={busy} onClick={onClose}>×</button></header>
  <div className="ks-asset-tools"><label>Szukaj grafiki<input type="search" value={search} disabled={busy} onChange={e=>{setSearch(e.target.value);setPage(1);setItems([]);}}/></label>{canManage&&<button disabled={busy} onClick={()=>file.current?.click()}>{busy?'Trwa operacja…':'Dodaj nową grafikę'}</button>}<input ref={file} className="ks-file" type="file" accept="image/png,image/jpeg,image/webp" aria-label="Plik nowej grafiki" onChange={e=>{const value=e.target.files?.[0];if(value)void upload(value);}}/></div>
  <small>PNG, JPG, WebP · do 32 MB. Grafiki wstawiamy w skali 300 DPI.</small>
  {error&&<p className="ks-error" role="alert">{error}</p>}
  <div className="ks-asset-results" aria-busy={loading}>
   <div className="ks-asset-grid">{items.map(asset=><div key={asset.id} className="ks-asset-tile"><button className={'ks-asset-card'+(selected?.id===asset.id?' ks-asset-selected':'')} aria-pressed={selected?.id===asset.id} disabled={busy} onClick={()=>setSelected(asset)}><div className="ks-asset-preview"><PrivateSheetImage id={asset.id} preview data={asset.preview}/></div><strong>{asset.name??'Grafika'}</strong><small>{asset.width} × {asset.height} px</small></button>{canManage&&<button className="ks-asset-delete" aria-label={'Usuń grafikę: '+(asset.name??'Grafika')} title="Usuń z biblioteki" disabled={busy} onClick={()=>void remove(asset)}><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg></button>}</div>)}</div>
   {loading?<p role="status">Wczytywanie…</p>:!items.length?<p>{search?'Nie znaleziono grafik.':'Biblioteka jest pusta. Dodaj pierwszą grafikę.'}</p>:null}
   {hasMore&&<button disabled={loading||busy} onClick={()=>setPage(n=>n+1)}>Pokaż więcej</button>}
  </div>
  <footer><span>{selected?.name??''}</span><button disabled={busy} onClick={onClose}>Anuluj</button><button className="ks-primary" disabled={!selected||busy} onClick={()=>selected&&onChoose(selected)}>Wstaw grafikę</button></footer>
 </dialog>;
}
