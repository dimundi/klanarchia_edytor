type ApiConfig = { apiUrl: string; nonce: string };
let config: ApiConfig;
export function configureApi(value: ApiConfig) { config = value; }
export class ApiError extends Error { constructor(public status: number, message: string) { super(message); } }
export async function readSheetImage(id:string,signal:AbortSignal,preview=false):Promise<Blob> {
 const url=new URL(config.apiUrl);url.pathname=url.pathname.replace(/\/bootstrap\/?$/,'/sheet-assets/'+encodeURIComponent(id));
 if(preview)url.searchParams.set('preview','1');
 const response=await fetch(url,{credentials:'same-origin',headers:{'X-WP-Nonce':config.nonce},cache:'no-store',signal});
 if(!response.ok)throw new ApiError(response.status,'Nie udało się pobrać grafiki.');
 return response.blob();
}
export async function uploadSheetBackground(file: File): Promise<import('./sheet-template-model').ImageAsset> {
 const url = new URL(config.apiUrl); url.pathname = url.pathname.replace(/\/bootstrap\/?$/, '/sheet-backgrounds');
 const data = new FormData(); data.append('background', file);
 const response = await fetch(url, {method:'POST', credentials:'same-origin', headers:{'X-WP-Nonce':config.nonce}, body:data});
 const body = await response.json().catch(()=>({}));
 if (!response.ok) throw new ApiError(response.status, body.message || 'Nie udało się wczytać grafiki.');
 return body;
}
export async function request<T>(path: string, method = 'GET', data?: unknown): Promise<T> {
 const url = new URL(config.apiUrl); url.pathname = url.pathname.replace(/\/bootstrap\/?$/, '/' + path.split('?')[0]);
 const query = path.split('?')[1]; if (query) new URLSearchParams(query).forEach((v, k) => url.searchParams.set(k, v));
 const response = await fetch(url, { method, credentials: 'same-origin', headers: { 'X-WP-Nonce': config.nonce, ...(data === undefined ? {} : { 'Content-Type': 'application/json' }) }, ...(data === undefined ? {} : { body: JSON.stringify(data) }) });
 const body = await response.json().catch(() => ({}));
 if (!response.ok) throw new ApiError(response.status, body.message || 'Request failed');
 return body as T;
}

export async function uploadPreparedCardPdf(id:string,fingerprint:string,blob:Blob){const url=new URL(config.apiUrl);url.pathname=url.pathname.replace(/\/bootstrap\/?$/,'/public-cards/'+id+'/prepared-pdf');const data=new FormData();data.append('fingerprint',fingerprint);data.append('pdf',blob,'card.pdf');const response=await fetch(url,{method:'POST',credentials:'same-origin',headers:{'X-WP-Nonce':config.nonce},body:data});if(!response.ok){const body=await response.json().catch(()=>({}));throw new ApiError(response.status,body.message||'Nie udało się zapisać gotowego PDF.');}}
export async function downloadEditorFile(path:string,name:string){const url=new URL(config.apiUrl);url.pathname=url.pathname.replace(/\/bootstrap\/?$/,'/'+path);const response=await fetch(url,{credentials:'same-origin',headers:{'X-WP-Nonce':config.nonce},cache:'no-store'});if(!response.ok){const body=await response.json().catch(()=>({}));throw new ApiError(response.status,body.message||'Nie udało się pobrać pliku.');}const objectUrl=URL.createObjectURL(await response.blob()),link=document.createElement('a');link.href=objectUrl;link.download=name.replace(/[<>:"/\\|?*\x00-\x1f]/g,'-');link.click();setTimeout(()=>URL.revokeObjectURL(objectUrl),30000);}
