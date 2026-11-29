<?php
if(!in_array(wp_get_environment_type(),['local','development'],true))throw new RuntimeException('Local DEV only');
global $wpdb;$previous=get_current_user_id();$admin=(int)get_users(['role'=>'administrator','number'=>1,'fields'=>'ID'])[0];$template=wp_generate_uuid4();$card=wp_generate_uuid4();
function ke_variant_assert($v,$message){if(!$v)throw new RuntimeException($message);}
function ke_variant_request($method,$path,$body=null){$r=new WP_REST_Request($method,'/klanarchia-editor/v1/'.$path);if($body!==null){$r->set_header('Content-Type','application/json');$r->set_body(wp_json_encode($body));}return rest_do_request($r);}
try{
 wp_set_current_user($admin);
 $base=['layerId'=>'layer','kind'=>'text','x'=>10,'y'=>10,'width'=>100,'height'=>24,'visible'=>true,'locked'=>false,'opacity'=>1];
 $common=$base+['id'=>'common','name'=>'Wspólny','fieldId'=>'common-field'];$a=$base+['id'=>'component-a','name'=>'A','fieldId'=>'a-field','variantId'=>'variant-a'];$b=$base+['id'=>'component-b','name'=>'B','fieldId'=>'b-field','variantId'=>'variant-b'];
 $doc=['schemaVersion'=>4,'kind'=>'sheet-template','name'=>'QA variants','page'=>'A4','layers'=>[['id'=>'layer','name'=>'Warstwa','visible'=>true,'locked'=>false]],'variants'=>[['id'=>'variant-a','name'=>'Wariant A'],['id'=>'variant-b','name'=>'Wariant B']],'components'=>[$common,$a,$b]];
 ke_sheet_save($template,$doc,0);$read=ke_sheet_read($template);ke_variant_assert($read['template']==$doc,'Variant template round trip');
 foreach(['unknown','many'] as $case){$bad=$doc;$bad['components'][1]['variantId']=$case==='unknown'?'missing':['variant-a','variant-b'];try{ke_validate_sheet($bad);throw new RuntimeException('Invalid component variant accepted');}catch(KE_Request_Error $e){ke_variant_assert($e->status===400,'Wrong variant error');}}
 $bad=$doc;$bad['variants'][1]['id']='variant-a';try{ke_validate_sheet($bad);throw new RuntimeException('Duplicate variant accepted');}catch(KE_Request_Error $e){}
 $d=['schemaVersion'=>1,'kind'=>'sheet-card','public'=>true,'variantId'=>'variant-a','name'=>'QA variants card','description'=>'','templateId'=>$template,'type'=>'faction','faction'=>null,'archetypeId'=>null,'language'=>'pl','iconId'=>null,'values'=>[],'aspects'=>[],'talents'=>[]];
 ke_sheet_card_save($card,$d,0);ke_variant_assert(ke_sheet_card_read($card)['document']['variantId']==='variant-a','Card selection lost');
 $bad=$d;$bad['variantId']='missing';$r=ke_variant_request('PUT','sheet-cards/'.$card,['revision'=>1,'document'=>$bad]);ke_variant_assert($r->get_status()===400,'Unknown card variant accepted');
 $snapshot=ke_variant_request('GET','public-cards/'.$card);ke_variant_assert($snapshot->get_status()===200&&$snapshot->get_data()['card']['document']['variantId']==='variant-a','Client snapshot lost chosen variant');
 $doc['variants']=[];foreach($doc['components'] as &$c)unset($c['variantId']);unset($c);ke_sheet_save($template,$doc,1);ke_variant_assert(ke_sheet_card_read($card)['document']['variantId']===null,'Removed variant fallback');
 echo "PASS: template/card variant round trip, single component assignment, unknown/duplicate variants rejected, client selection inherited, removed variant fallback.\n";
}finally{
 $wpdb->query('ROLLBACK');$id=(int)$wpdb->get_var($wpdb->prepare('SELECT id FROM '.ke_table('sheet_cards').' WHERE uuid=%s',$card));if($id){ke_db_write('delete','sheet_card_versions',['card_id'=>$id]);ke_db_write('delete','sheet_cards',['id'=>$id]);}
 $id=(int)$wpdb->get_var($wpdb->prepare('SELECT id FROM '.ke_table('templates').' WHERE uuid=%s',$template));if($id){ke_db_write('update','templates',['current_version_id'=>null],['id'=>$id]);ke_db_write('delete','template_versions',['template_id'=>$id]);ke_db_write('delete','templates',['id'=>$id]);}wp_set_current_user($previous);
}
