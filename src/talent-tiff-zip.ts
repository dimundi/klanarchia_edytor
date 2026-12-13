import {Zip,ZipDeflate} from 'fflate';

export function talentTiffZip(signal:AbortSignal){
 let chunks:ArrayBuffer[]=[],failure:Error|undefined;
 let resolve!:(blob:Blob)=>void,reject!:(error:Error)=>void;
 const finished=new Promise<Blob>((yes,no)=>{resolve=yes;reject=no;});
 void finished.catch(()=>{});
 const zip=new Zip((error,data,final)=>{
  if(error){failure=error;reject(error);return;}
  chunks.push(data.slice().buffer as ArrayBuffer);
  if(final){signal.removeEventListener('abort',cancel);resolve(new Blob(chunks,{type:'application/zip'}));chunks=[];}
 });
 function cancel(){zip.terminate();chunks=[];reject(new DOMException('Anulowano eksport.','AbortError'));}
 signal.addEventListener('abort',cancel,{once:true});
 return {
  async add(path:string,blob:Blob){signal.throwIfAborted();if(failure)throw failure;const bytes=new Uint8Array(await blob.arrayBuffer());signal.throwIfAborted();const file=new ZipDeflate(path,{level:6});zip.add(file);file.push(bytes,true);if(failure)throw failure;},
  async finish(){signal.throwIfAborted();if(failure)throw failure;zip.end();return finished;},
  dispose(){signal.removeEventListener('abort',cancel);zip.terminate();chunks=[];}
 };
}
