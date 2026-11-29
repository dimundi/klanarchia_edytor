<?php
// Local-only integration test; all its temporary records are removed in finally.
if(!in_array(wp_get_environment_type(),['local','development'],true))throw new RuntimeException('Local DEV required');
global $wpdb;
function ke_sheet_assert($condition,$message){if(!$condition)throw new RuntimeException($message);}
function ke_sheet_call($method,$path,$body=null){$r=new WP_REST_Request($method,'/klanarchia-editor/v1/'.$path);if($body!==null){$r->set_header('Content-Type','application/json');$r->set_body(wp_json_encode($body));}return rest_do_request($r);}
$admin=(int)get_users(['role'=>'administrator','number'=>1,'fields'=>'ID'])[0];$previous=get_current_user_id();$id=wp_generate_uuid4();$image=null;$file=null;
try{
 wp_set_current_user($admin);
 $routes=rest_get_server()->get_routes();ke_sheet_assert(!isset($routes['/klanarchia-editor/v1/card-layouts'])&&!isset($routes['/klanarchia-editor/v1/character-template']),'Legacy routes remain');
 $layer=['id'=>'layer-a','name'=>'Warstwa A','visible'=>true,'locked'=>false];$second=['id'=>'layer-b','name'=>'Warstwa B','visible'=>false,'locked'=>true];
 $doc=['schemaVersion'=>4,'kind'=>'sheet-template','name'=>'QA temporary sheet','page'=>'A4','layers'=>[$layer,$second],'components'=>[]];
 $put=fn($d,$revision)=>ke_sheet_call('PUT','sheet-templates/'.$id,['revision'=>$revision,'template'=>$d]);
 $r=$put($doc,0);ke_sheet_assert($r->get_status()===200&&$r->get_data()['revision']===1,'Initial save failed');
 ke_sheet_assert(ke_sheet_call('GET','sheet-templates/'.$id)->get_data()['template']==$doc,'Empty layers not preserved');
 ke_sheet_assert(in_array($id,array_column(ke_sheet_call('GET','sheet-templates')->get_data()['items'],'id'),true),'List missing saved item');
 $file=wp_tempnam('ke-sheet-qa');file_put_contents($file,base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII='));
 $asset=ke_sheet_store_file(['tmp_name'=>$file,'name'=>'ke-sheet-qa.png','error'=>UPLOAD_ERR_OK],false);$image=$asset['id'];
 $wpdb->update(ke_table('sheet_assets'),['legacy_attachment_id'=>987654321],['uuid'=>$image]);
 $base=['layerId'=>'layer-a','name'=>'Component','x'=>20,'y'=>30,'width'=>14,'height'=>14,'visible'=>true,'locked'=>false,'opacity'=>1];
 $graphic=array_merge($base,['id'=>'picture','kind'=>'image','imageId'=>$image,'width'=>200,'height'=>300]);
 $heat=array_merge($base,['id'=>'heat','kind'=>'heat','name'=>'Żar','semanticKey'=>'heat','groupId'=>'heat-group','fieldIds'=>['heat-1','heat-2','heat-3'],'width'=>58]);
 $text=array_merge($base,['id'=>'text','kind'=>'text','semanticKey'=>'character-name','fieldId'=>'name-field','width'=>150,'height'=>24]);
 $slot=array_merge($base,['id'=>'talent','kind'=>'talent','semanticKey'=>'talent','fieldId'=>'talent-field','width'=>185.67,'height'=>101.76]);
 $aspectId=(int)$wpdb->get_var('SELECT id FROM '.ke_table('faction_aspects').' WHERE active=1 LIMIT 1');$languageId=(int)$wpdb->get_var('SELECT id FROM '.ke_table('world_languages').' WHERE active=1 LIMIT 1');
 $aspect=array_merge($base,['id'=>'aspect','kind'=>'aspect','semanticKey'=>'aspect','fieldId'=>'aspect-field','recordId'=>$aspectId]);
 $language=array_merge($base,['id'=>'language','kind'=>'language','semanticKey'=>'language','fieldId'=>'language-field','recordId'=>$languageId]);
 $flow=array_merge($base,['id'=>'aspect-flow','kind'=>'aspects','name'=>'Aspekty','fieldId'=>'aspect-flow-field','width'=>260,'height'=>110,'aspectItems'=>[['fieldId'=>'aspect-flow-item','recordId'=>$aspectId,'text'=>'QA aspect']],'aspectStyle'=>['fontSize'=>10,'lineHeight'=>12,'checkboxSize'=>8,'gap'=>4]]);
 $doc['components']=[$graphic,$heat,$text,$slot,$aspect,$language,$flow];$r=$put($doc,1);ke_sheet_assert($r->get_status()===200,'Mixed-component save failed');
 foreach($doc['components'] as &$component)unset($component['semanticKey']);unset($component);
 ke_sheet_assert(!isset($r->get_data()['template']['components'][1]['semanticKey']),'Roll20 identifier retained in template');
 $doc['components'][1]['width']=14;
 $doc['components'][1]['heatPositions']=[['x'=>0,'y'=>0,'width'=>14,'height'=>$heat['height']],['x'=>22,'y'=>0,'width'=>14,'height'=>$heat['height']],['x'=>44,'y'=>0,'width'=>14,'height'=>$heat['height']]];
 ke_sheet_assert($r->get_data()['template']==$doc,'Component data/persistent field IDs changed');ke_sheet_assert($r->get_data()['images']->{$image}['id']===$image,'Image metadata missing');
 $neutral=$doc;$neutral['components'][6]['aspectItems']=[];
 ke_sheet_assert(ke_validate_sheet($neutral)['components'][6]['aspectItems']===[],'Neutral aspect area rejected or populated with preview data');
 ke_sheet_assert($put($doc,1)->get_status()===409,'Stale revision accepted');
 $bad=$doc;$bad['name']=' ';ke_sheet_assert($put($bad,2)->get_status()===400,'Empty name accepted');
 foreach(['layerId'=>'missing','width'=>0,'opacity'=>2,'locked'=>'yes','id'=>'<unsafe>'] as $key=>$value){$bad=$doc;$bad['components'][0][$key]=$value;ke_sheet_assert($put($bad,2)->get_status()===400,'Bad component '.$key.' accepted');}
 $bad=$doc;$bad['components'][2]['fieldId']='heat-1';ke_sheet_assert($put($bad,2)->get_status()===400,'Duplicate mechanical ID accepted');
 $bad=$doc;$bad['components'][1]['fieldIds']=['a','b'];ke_sheet_assert($put($bad,2)->get_status()===400,'Malformed heat accepted');
 $bad=$doc;$bad['components'][4]['recordId']=-1;ke_sheet_assert($put($bad,2)->get_status()===400,'Invalid source record accepted');
 $bad=$doc;$bad['components'][6]['aspectItems'][0]['fieldId']='heat-1';ke_sheet_assert($put($bad,2)->get_status()===400,'Duplicate flow field accepted');
 $bad=$doc;$bad['components'][6]['aspectItems'][0]['recordId']=-1;ke_sheet_assert($put($bad,2)->get_status()===400,'Invalid flow source accepted');
 $bad=$doc;$bad['components'][6]['aspectStyle']['fontSize']=0;ke_sheet_assert($put($bad,2)->get_status()===400,'Invalid flow font size accepted');
 $bad=$doc;$bad['components'][3]['width']=100;ke_sheet_assert($put($bad,2)->get_status()===400,'Scaled talent accepted');
 $bad=$doc;$bad['faction']='soldaci';ke_sheet_assert($put($bad,2)->get_status()===400,'Template faction accepted');
 $bad=$doc;$bad['layers']=[];ke_sheet_assert($put($bad,2)->get_status()===400,'Missing layers accepted');
 // Same layer can contain image and several mechanical components; moving them does not change IDs.
 $doc['components'][1]['layerId']='layer-b';$doc['layers']=[$second,$layer];$doc['components']=array_reverse($doc['components']);$r=$put($doc,2);ke_sheet_assert($r->get_status()===200&&$r->get_data()['template']==$doc,'Move/order/state round trip failed');
 $templateId=(int)$wpdb->get_var($wpdb->prepare('SELECT id FROM '.ke_table('templates').' WHERE uuid=%s',$id));
 $old=['schemaVersion'=>2,'kind'=>'sheet-template','name'=>'Legacy QA','page'=>'A4','layers'=>[['id'=>'legacy-layer','name'=>'Tło','imageId'=>$image,'x'=>12,'y'=>34,'width'=>200,'height'=>300,'visible'=>true,'locked'=>true,'opacity'=>.4]],'fields'=>[]];
 $raw=wp_json_encode($old,JSON_UNESCAPED_UNICODE);ke_db_write('insert','template_versions',['template_id'=>$templateId,'version_no'=>4,'schema_version'=>2,'document'=>$raw,'created_at'=>current_time('mysql',true),'created_by'=>$admin]);$oldVersion=(int)$wpdb->insert_id;
 ke_db_write('update','templates',['current_version_id'=>$oldVersion,'lock_version'=>4],['id'=>$templateId]);
 $converted=ke_sheet_call('GET','sheet-templates/'.$id)->get_data()['template'];ke_sheet_assert($converted['schemaVersion']===4&&$converted['layers'][0]['id']==='legacy-layer'&&$converted['layers'][0]['locked'],'Legacy layer identity/state lost');
 $c=$converted['components'][0];ke_sheet_assert($c['kind']==='image'&&$c['x']===12&&$c['y']===34&&$c['opacity']===.4,'Legacy graphic geometry lost');
 ke_sheet_assert($put($converted,4)->get_status()===200,'Converted save failed');ke_sheet_assert($wpdb->get_var($wpdb->prepare('SELECT document FROM '.ke_table('template_versions').' WHERE id=%d',$oldVersion))===$raw,'Historical JSON rewritten');
 $old=['schemaVersion'=>1,'kind'=>'sheet-template','name'=>'Old single image','type'=>'faction','faction'=>'soldaci','page'=>'A4','backgroundId'=>987654321,'fields'=>[]];$c=ke_validate_sheet($old)['components'][0];ke_sheet_assert(abs($c['y']-(841.8898-595.2756)/2)<.001,'Legacy A4 fit changed');
 $talent=$wpdb->get_var("SELECT uuid FROM ".ke_table('templates')." WHERE kind='talent_card' LIMIT 1");ke_sheet_assert(ke_sheet_call('PUT','sheet-templates/'.$talent,['revision'=>0,'template'=>$doc])->get_status()===409,'Talent template overwrite accepted');
 $user=wp_get_current_user();$user->allcaps['manage_options']=false;$user->allcaps['klanarchia_editor_creator']=true;
 ke_sheet_assert(ke_sheet_call('GET','sheet-templates/'.$id)->get_status()===200,'Creator cannot read');ke_sheet_assert($put($doc,5)->get_status()>=400,'Creator can save');ke_sheet_assert(ke_sheet_call('POST','sheet-backgrounds')->get_status()>=400,'Creator can upload');
 wp_set_current_user(0);ke_sheet_assert(ke_sheet_call('GET','sheet-templates')->get_status()>=400,'Anonymous read allowed');ke_sheet_assert($put($doc,5)->get_status()>=400,'Anonymous write allowed');
 echo "PASS: mixed components on layers, heat IDs and sources, move/order/state round trip, validation, conflicts, permissions, legacy 1/2 conversion and unchanged history.\n";
}finally{
 $wpdb->query('ROLLBACK');$template=$wpdb->get_var($wpdb->prepare('SELECT id FROM '.ke_table('templates').' WHERE uuid=%s',$id));if($template){ke_db_write('update','templates',['current_version_id'=>null],['id'=>(int)$template]);ke_db_write('delete','template_versions',['template_id'=>(int)$template]);ke_db_write('delete','templates',['id'=>(int)$template]);}
 if($image){$asset=ke_sheet_asset_row($image);wp_delete_file(ke_sheet_asset_file($asset));ke_db_write('delete','sheet_assets',['uuid'=>$image]);}if($file)wp_delete_file($file);wp_set_current_user($previous);
}
