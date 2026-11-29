<?php
if(!defined('WP_CLI')||!WP_CLI||!ke_can_manage_templates())throw new RuntimeException('Admin CLI required');
global $wpdb;
function ke_aspect_assert($v,$m){if(!$v)throw new RuntimeException($m);}
function ke_aspect_error($status,$fn){global $wpdb;try{$fn();}catch(KE_Request_Error $e){$wpdb->query('ROLLBACK');ke_aspect_assert($e->status===$status,'Wrong error');return;}throw new RuntimeException('Expected rejection');}
$scope='';foreach(['soldaci','mechanisci','hanza','rytualisci'] as $f)if(!ke_faction_aspects_read($f,'en')['items']){$scope=$f;break;}
ke_aspect_assert($scope!=='','No empty EN test scope');
$baseline=ke_faction_aspects_read($scope,'en');$ids=[];$prefix='QA-'.wp_generate_uuid4();
try{
 $created=ke_faction_aspects_save($scope,'en',[['name'=>$prefix.'-A'],['name'=>$prefix.'-B']],$baseline['revision']);
 $a=$created['items'][0];$b=$created['items'][1];$ids=[$a['id'],$b['id']];
 ke_aspect_assert(is_int($a['id'])&&$a['id']!==$b['id'],'Unique IDs missing');
 $a['name']=$prefix.'-renamed';
 $updated=ke_faction_aspects_save($scope,'en',[$b,$a],$created['revision']);
 ke_aspect_assert(array_column($updated['items'],'id')===[$b['id'],$a['id']],'Reorder changed IDs');
 ke_aspect_assert($updated['items'][1]['name']===$a['name']&&array_column($updated['items'],'order')===[1,2],'Rename/order lost');
 ke_aspect_error(409,fn()=>ke_faction_aspects_save($scope,'en',$updated['items'],$created['revision']));
 ke_aspect_error(400,fn()=>ke_faction_aspects_save($scope,'en',[$a,$a],$updated['revision']));
 $foreign=(int)$wpdb->get_var('SELECT id FROM '.ke_table('faction_aspects')." WHERE language='pl' LIMIT 1");
 ke_aspect_error(400,fn()=>ke_faction_aspects_save($scope,'en',[['id'=>$foreign,'name'=>$prefix]],$updated['revision']));
 ke_aspect_error(400,fn()=>ke_faction_aspects_save($scope,'en',[$prefix],$updated['revision']));
 $removed=ke_faction_aspects_save($scope,'en',[$a],$updated['revision']);
 ke_aspect_assert((int)$wpdb->get_var($wpdb->prepare('SELECT active FROM '.ke_table('faction_aspects').' WHERE id=%d',$b['id']))===0,'Removal deleted identity');
 ke_aspect_assert($removed['items'][0]['id']===$a['id'],'Removal changed other identity');
 $event=json_decode($wpdb->get_var($wpdb->prepare('SELECT document FROM '.ke_table('faction_aspect_events').' WHERE id=%d',$removed['revision'])),true);
 ke_aspect_assert($event[0]['id']===$a['id'],'History lost ID');
 $all=$wpdb->get_results('SELECT * FROM '.ke_table('faction_aspects').' ORDER BY id',ARRAY_A);ke_faction_aspects_migrate();
 ke_aspect_assert($all===$wpdb->get_results('SELECT * FROM '.ke_table('faction_aspects').' ORDER BY id',ARRAY_A),'Migration changed IDs');
 wp_set_current_user(0);ke_aspect_assert(rest_do_request(new WP_REST_Request('GET','/klanarchia-editor/v1/aspects/factions/soldaci'))->get_status()>=400,'Anonymous read');
 echo "OK: aspect IDs, rename, reorder, archival, audit, stale revision, scope/ID validation and migration idempotence.\n";
}finally{
 $wpdb->query('ROLLBACK');
 foreach($ids as $id)ke_db_write('delete','faction_aspects',['id'=>$id]);
 ke_db_query($wpdb->prepare('DELETE FROM '.ke_table('faction_aspect_events').' WHERE faction=%s AND language=%s AND id>%d',$scope,'en',$baseline['revision']));
}
