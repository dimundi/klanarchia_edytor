import {useEffect,useRef,useState} from 'react';
import {readSheetImage} from './editor-api';
const previews=new Map<string,Blob>();
export default function PrivateSheetImage({id,preview=false,data}:{id:string;preview?:boolean;data?:string}){
 const host=useRef<HTMLSpanElement>(null),[visible,setVisible]=useState(!preview);
 const [src,setSrc]=useState(''),[failed,setFailed]=useState(false);
 useEffect(()=>{if(!preview){setVisible(true);return;}const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){setVisible(true);observer.disconnect();}},{rootMargin:'150px'});if(host.current)observer.observe(host.current);return()=>observer.disconnect();},[preview,id]);
 useEffect(()=>{if(!visible)return;if(data!==undefined){setSrc(data);setFailed(!data);return;}const controller=new AbortController();let objectUrl='',alive=true;setSrc('');setFailed(false);
  const cached=preview?previews.get(id):undefined;
  (cached?Promise.resolve(cached):readSheetImage(id,controller.signal,preview)).then(blob=>{if(alive){if(preview){previews.set(id,blob);if(previews.size>60)previews.delete(previews.keys().next().value!);}objectUrl=URL.createObjectURL(blob);setSrc(objectUrl);}}).catch(()=>{if(alive&&!controller.signal.aborted)setFailed(true);});
  return()=>{alive=false;controller.abort();if(objectUrl)URL.revokeObjectURL(objectUrl);};
 },[id,preview,visible,data]);
 const content=src?<img src={src} alt="" draggable={false}/>:failed?<small role="alert">Błąd grafiki</small>:null;
 return preview?<span ref={host} style={{display:'flex',width:'100%',height:'100%',alignItems:'center',justifyContent:'center'}}>{content}</span>:content;
}
