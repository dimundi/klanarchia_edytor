type ApiConfig = { apiUrl: string; nonce: string };
let config: ApiConfig;
const sheetImages=new Map<string,Blob>();
let sheetImageBytes=0;
const maxSheetImageBytes=48*1024*1024;
export function configureApi(value: ApiConfig) {
 if(!config||config.apiUrl!==value.apiUrl||config.nonce!==value.nonce){sheetImages.clear();sheetImageBytes=0;}
 config = value;
}
export class ApiError extends Error { constructor(public status: number, message: string) { super(message); } }
export async function convertTalentTiff(code:string,image:Blob,signal:AbortSignal){const url=new URL(config.apiUrl);url.pathname=url.pathname.replace(/\/bootstrap\/?$/,'/talents/tiff');const body=new FormData();body.append('code',code);body.append('image',image,code+'.png');const response=await fetch(url,{method:'POST',credentials:'same-origin',headers:{'X-WP-Nonce':config.nonce},body,signal});if(!response.ok){const data=await response.json().catch(()=>({}));throw Error(data.message||'Nie udało się utworzyć pliku eksportu.');}if(!response.headers.get('content-type')?.includes('application/pdf'))throw Error('Serwer nie zwrócił pliku PDF.');return response.blob();}
export async function readSheetImage(id:string,signal:AbortSignal,preview=false):Promise<Blob> {
 signal.throwIfAborted();
 const key=(preview?'preview:':'original:')+id,cached=sheetImages.get(key);
 if(cached){sheetImages.delete(key);sheetImages.set(key,cached);return cached;}
 const url=new URL(config.apiUrl);url.pathname=url.pathname.replace(/\/bootstrap\/?$/,'/sheet-assets/'+encodeURIComponent(id));
 if(preview)url.searchParams.set('preview','1');
 const response=await fetch(url,{credentials:'same-origin',headers:{'X-WP-Nonce':config.nonce},cache:'no-store',signal});
 if(!response.ok)throw new ApiError(response.status,'Nie udało się pobrać grafiki.');
 const blob=await response.blob();signal.throwIfAborted();
 if(blob.size<=maxSheetImageBytes){
  const previous=sheetImages.get(key);if(previous)sheetImageBytes-=previous.size;
  sheetImages.delete(key);sheetImages.set(key,blob);sheetImageBytes+=blob.size;
  while(sheetImageBytes>maxSheetImageBytes){const oldest=sheetImages.keys().next().value!;sheetImageBytes-=sheetImages.get(oldest)!.size;sheetImages.delete(oldest);}
 }
 return blob;
}
export async function uploadSheetBackground(file: File): Promise<import('./sheet-template-model').ImageAsset> {
 const url = new URL(config.apiUrl); url.pathname = url.pathname.replace(/\/bootstrap\/?$/, '/sheet-backgrounds');
 const data = new FormData(); data.append('background', file);
 const response = await fetch(url, {method:'POST', credentials:'same-origin', headers:{'X-WP-Nonce':config.nonce}, body:data});
 const body = await response.json().catch(()=>({}));
 if (!response.ok) throw new ApiError(response.status, body.message || 'Nie udało się wczytać grafiki.');
 return body;
}
export async function request<T>(path: string, method = 'GET', data?: unknown, signal?:AbortSignal): Promise<T> {
 const url = new URL(config.apiUrl); url.pathname = url.pathname.replace(/\/bootstrap\/?$/, '/' + path.split('?')[0]);
 const query = path.split('?')[1]; if (query) new URLSearchParams(query).forEach((v, k) => url.searchParams.set(k, v));
 const response = await fetch(url, { method, signal, credentials: 'same-origin', headers: { 'X-WP-Nonce': config.nonce, ...(data === undefined ? {} : { 'Content-Type': 'application/json' }) }, ...(data === undefined ? {} : { body: JSON.stringify(data) }) });
 const body = await response.json().catch(() => ({}));
 if (!response.ok) throw new ApiError(response.status, body.message || 'Request failed');
 signal?.throwIfAborted();
 return body as T;
}

export async function uploadPreparedCardPdf(id:string,fingerprint:string,blob:Blob,rendererVersion:number,signal?:AbortSignal){signal?.throwIfAborted();const url=new URL(config.apiUrl);url.pathname=url.pathname.replace(/\/bootstrap\/?$/,'/public-cards/'+id+'/prepared-pdf');const data=new FormData();data.append('fingerprint',fingerprint);data.append('rendererVersion',String(rendererVersion??''));data.append('pdf',blob,'card.pdf');const response=await fetch(url,{method:'POST',credentials:'same-origin',headers:{'X-WP-Nonce':config.nonce},body:data,signal});if(!response.ok){const body=await response.json().catch(()=>({}));throw new ApiError(response.status,body.message||'Nie udało się zapisać gotowego PDF.');}}
export function downloadEditorFile(path:string,name:string){const url=new URL(config.apiUrl);url.pathname=url.pathname.replace(/\/bootstrap\/?$/,'/'+path);url.search='';const link=document.createElement('a');link.href=url.href;link.download=name.replace(/[<>:"/\\|?*\x00-\x1f]/g,'-');document.body.append(link);link.click();link.remove();}
