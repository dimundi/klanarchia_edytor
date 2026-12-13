import {useState} from 'react';
import {ApiError,request} from './editor-api';
import {readTalent,type TalentListItem,type TalentRecord} from './talent-api';

export default function TalentInlineComment({item,language,disabled}:{item:TalentListItem;language:'pl'|'en';disabled:boolean}){
 const pl=language==='pl';
 const [comment,setComment]=useState(item.settings.developerComment??''),[draft,setDraft]=useState(comment),[revision,setRevision]=useState(item.revision),[editing,setEditing]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState('');
 if(!comment.trim()&&!editing)return null;
 async function save(){
  if(busy)return;setBusy(true);setError('');
  try{
   let record=await readTalent(item.id,language),saveLanguage=language;
   if(record.revision!==revision)throw new ApiError(409,'Talent changed');
   if(!record.hasTranslation){saveLanguage='pl';record=await readTalent(item.id,'pl');if(record.revision!==revision)throw new ApiError(409,'Talent changed');}
   const saved=await request<TalentRecord>('talents/'+item.id+'?language='+saveLanguage,'PUT',{revision,categoryId:record.categoryId,status:record.status,content:record.content,settings:{...record.settings,developerComment:draft},validation:{...record.validation,complete:record.validation.status==='checked'}});
   setComment(saved.settings.developerComment??'');setDraft(saved.settings.developerComment??'');setRevision(saved.revision);setEditing(false);
  }catch(e){setError(e instanceof ApiError&&e.status===409?(pl?'Talent zmienił się w międzyczasie. Otwórz go ponownie; komentarz pozostaje tutaj.':'The talent changed. Reopen it; your comment is kept here.'):(pl?'Nie udało się zapisać komentarza.':'Could not save the comment.'));}
  finally{setBusy(false);}
 }
 return <section className={'ke-developer-comment ke-inline-comment'+(editing?' is-editing':'')} aria-label={pl?'Komentarz dla dewelopera':'Developer comment'}>
  <div className="ke-inline-comment-heading">{editing&&<strong>{pl?'Komentarz dla dewelopera':'Developer comment'}</strong>}{!editing&&<button type="button" disabled={disabled} onClick={()=>{setDraft(comment);setError('');setEditing(true);}}>{pl?'Edytuj':'Edit'}</button>}</div>
  {editing?<><label><span className="screen-reader-text">{pl?'Treść komentarza':'Comment text'}</span><textarea rows={3} maxLength={10000} disabled={busy||disabled} value={draft} onChange={e=>setDraft(e.target.value)}/></label><div className="ke-inline-comment-actions"><button type="button" disabled={busy||disabled||draft===comment} onClick={()=>void save()}>{busy?(pl?'Zapisywanie…':'Saving…'):(pl?'Zapisz komentarz':'Save comment')}</button><button type="button" disabled={busy} onClick={()=>{setEditing(false);setDraft(comment);setError('');}}>{pl?'Anuluj':'Cancel'}</button></div></>:<p>{comment}</p>}
  {error&&<p role="alert">{error}</p>}
 </section>;
}
