<?php
if(!in_array(wp_get_environment_type(),['local','development'],true))throw new RuntimeException('Local DEV only');
global $wpdb;$previous=get_current_user_id();$admin=(int)get_users(['role'=>'administrator','number'=>1,'fields'=>'ID'])[0];$template=wp_generate_uuid4();$card=wp_generate_uuid4();
function ke_card_assert($value,$message){if(!$value)throw new RuntimeException($message);}
function ke_card_request($method,$path,$data=null){$r=new WP_REST_Request($method,'/klanarchia-editor/v1/'.$path);if($data!==null){$r->set_header('Content-Type','application/json');$r->set_body(wp_json_encode($data));}return rest_do_request($r);}
try{
 wp_set_current_user($admin);
 $layer=['id'=>'qa-layer','name'=>'QA','visible'=>true,'locked'=>false];
 $area=['id'=>'qa-area','layerId'=>'qa-layer','kind'=>'aspects','name'=>'Pole aspektów','x'=>20,'y'=>20,'width'=>160,'height'=>110,'visible'=>true,'locked'=>false,'opacity'=>1,'fieldId'=>'qa-area-field','aspectItems'=>[],'aspectStyle'=>['fontSize'=>9,'lineHeight'=>10.8,'checkboxSize'=>6,'gap'=>4]];
 $layout=['schemaVersion'=>4,'kind'=>'sheet-template','name'=>'QA card backend layout','page'=>'A4','layers'=>[$layer],'components'=>[$area,array_merge($area,['id'=>'qa-talent','kind'=>'talent','name'=>'Talent','fieldId'=>'qa-talent-field','width'=>185.67,'height'=>101.76])]];
 ke_sheet_save($template,$layout,0);$before=wp_json_encode(ke_sheet_read($template)['template']);
 $source=$wpdb->get_row('SELECT id,name FROM '.ke_table('faction_aspects')." WHERE faction='soldaci' AND language='pl' AND active=1 ORDER BY sort_order,id LIMIT 1",ARRAY_A);ke_card_assert((bool)$source,'Missing source aspects');
 $field='qa-area-field_'.$source['id'];
 $doc=['schemaVersion'=>1,'kind'=>'sheet-card','name'=>'QA card backend','description'=>'QA description','templateId'=>$template,'type'=>'faction','faction'=>'soldaci','archetypeId'=>null,'language'=>'pl','iconId'=>null,'values'=>[$field=>true],'aspects'=>['qa-area'=>[['fieldId'=>$field,'recordId'=>(int)$source['id'],'text'=>$source['name'].' QA']]]];
 $codes=ke_card_request('GET','sheet-faction-talents/soldaci')->get_data()['codes'];ke_card_assert(count($codes)===9,'Expected nine faction talents');$doc['talents']=['qa-talent'=>$codes[0]];$doc['autoFill']=['aspects'=>true,'talents'=>true];
 $put=fn($data,$revision)=>ke_card_request('PUT','sheet-cards/'.$card,['revision'=>$revision,'document'=>$data]);
 $r=$put($doc,0);ke_card_assert($r->get_status()===200,'Card save failed: '.wp_json_encode($r->get_data()));
 $result=ke_card_request('GET','sheet-cards/'.$card);ke_card_assert($result->get_status()===200,'Card read failed');
 $d=$result->get_data()['document'];ke_card_assert($d['values']->{$field}===true&&$d['aspects']->{'qa-area'}[0]['text']===$source['name'].' QA','Card data lost');
 ke_card_assert($d['talents']->{'qa-talent'}===$codes[0]&&$d['autoFill']['talents']===true,'Talent/options lost');
 ke_card_assert(wp_json_encode(ke_sheet_read($template)['template'])===$before,'Card changed template');
 ke_card_assert($wpdb->get_var($wpdb->prepare('SELECT name FROM '.ke_table('faction_aspects').' WHERE id=%d',$source['id']))===$source['name'],'Card changed aspect library');
 ke_card_assert($put($doc,0)->get_status()===409,'Card conflict not detected');
 $bad=$doc;$bad['aspects']['qa-area'][0]['fieldId']='wrong';ke_card_assert($put($bad,1)->get_status()===400,'Wrong aspect field accepted');
 $changed=$doc;$changed['faction']='hanza';$preserved=ke_validate_sheet_card($changed,ke_sheet_read($template));ke_card_assert($preserved['aspects']->{'qa-area'}[0]['recordId']===(int)$source['id'],'Faction change lost manually retained aspect');
 $bad=$doc;$bad['talents']=['qa-area'=>$codes[0]];ke_card_assert($put($bad,1)->get_status()===400,'Non-talent slot accepted');
 $bad=$doc;$bad['autoFill']=['aspects'=>false,'talents'=>false];$bad['faction']='hanza';$valid=ke_validate_sheet_card($bad,ke_sheet_read($template));ke_card_assert($valid['talents']->{'qa-talent'}===$codes[0]&&$valid['aspects']->{'qa-area'}[0]['recordId']===(int)$source['id'],'Disabled fill lost content');
 $user=wp_get_current_user();$user->allcaps['manage_options']=false;$user->allcaps['klanarchia_editor_creator']=true;ke_card_assert($put($doc,1)->get_status()===200,'Author card save rejected');
 $user->allcaps['klanarchia_editor_creator']=false;ke_card_assert($put($doc,2)->get_status()>=400,'Ordinary user saved global card');
 wp_set_current_user(0);ke_card_assert(ke_card_request('GET','sheet-cards/'.$card)->get_status()>=400,'Anonymous card access');
 wp_set_current_user($admin);$rowId=(int)$wpdb->get_var($wpdb->prepare('SELECT id FROM '.ke_table('sheet_cards').' WHERE uuid=%s',$card));ke_card_assert((int)$wpdb->get_var($wpdb->prepare('SELECT COUNT(*) FROM '.ke_table('sheet_card_versions').' WHERE card_id=%d',$rowId))===2,'Card history missing');
 echo "PASS: separate global card, aspect state/overrides round trip, template and source unchanged, history, conflict, invalid mapping and author/admin/access checks.\n";
}finally{
 $wpdb->query('ROLLBACK');$id=(int)$wpdb->get_var($wpdb->prepare('SELECT id FROM '.ke_table('sheet_cards').' WHERE uuid=%s',$card));if($id){ke_db_write('delete','sheet_card_versions',['card_id'=>$id]);ke_db_write('delete','sheet_cards',['id'=>$id]);}
 $id=(int)$wpdb->get_var($wpdb->prepare('SELECT id FROM '.ke_table('templates').' WHERE uuid=%s',$template));if($id){ke_db_write('update','templates',['current_version_id'=>null],['id'=>$id]);ke_db_write('delete','template_versions',['template_id'=>$id]);ke_db_write('delete','templates',['id'=>$id]);}wp_set_current_user($previous);
}
