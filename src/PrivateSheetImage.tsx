import {useEffect,useState} from 'react';
import {readSheetImage} from './editor-api';
export default function PrivateSheetImage({id}:{id:string}){
 const [src,setSrc]=useState(''),[failed,setFailed]=useState(false);
 useEffect(()=>{const controller=new AbortController();let objectUrl='',alive=true;setSrc('');setFailed(false);
  readSheetImage(id,controller.signal).then(blob=>{if(alive){objectUrl=URL.createObjectURL(blob);setSrc(objectUrl);}}).catch(()=>{if(alive&&!controller.signal.aborted)setFailed(true);});
  return()=>{alive=false;controller.abort();if(objectUrl)URL.revokeObjectURL(objectUrl);};
 },[id]);
 return src?<img src={src} alt="" draggable={false}/>:failed?<small role="alert">Błąd grafiki</small>:null;
}
