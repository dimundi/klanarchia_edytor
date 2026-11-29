<?php
if(!in_array(wp_get_environment_type(),['local','development'],true))throw new RuntimeException('Local DEV only');
global $wpdb;$previous=get_current_user_id();$admin=(int)get_users(['role'=>'administrator','number'=>1,'fields'=>'ID'])[0];$template=wp_generate_uuid4();$source=wp_generate_uuid4();$users=[];$copy=null;
function ke_pc_assert($v,$message){if(!$v)throw new RuntimeException($message);}
function ke_pc_request($method,$path,$data=null){$r=new WP_REST_Request($method,'/klanarchia-editor/v1/'.$path);if($data!==null){$r->set_header('Content-Type','application/json');$r->set_body(wp_json_encode($data));}return rest_do_request($r);}
try{
 wp_set_current_user($admin);
 foreach([1,2] as $n){$id=wp_insert_user(['user_login'=>'ke-qa-personal-'.wp_generate_uuid4(),'user_pass'=>wp_generate_password(40),'role'=>'subscriber']);ke_pc_assert(!is_wp_error($id),'Cannot create QA account');$users[]=$id;}
 $component=['id'=>'qa-name','layerId'=>'qa-layer','kind'=>'text','name'=>'Imię','x'=>20,'y'=>20,'width'=>150,'height'=>24,'visible'=>true,'locked'=>false,'opacity'=>1,'fieldId'=>'qa-field'];
 $layout=['schemaVersion'=>4,'kind'=>'sheet-template','name'=>'QA personal layout','page'=>'A4','layers'=>[['id'=>'qa-layer','name'=>'QA','visible'=>true,'locked'=>false]],'components'=>[$component]];
 ke_sheet_save($template,$layout,0);$before=wp_json_encode(ke_sheet_read($template)['template']);
 $doc=['schemaVersion'=>1,'kind'=>'sheet-card','name'=>'QA personal source','description'=>'QA','templateId'=>$template,'type'=>'faction','faction'=>null,'archetypeId'=>null,'language'=>'pl','iconId'=>null,'values'=>[],'aspects'=>[],'talents'=>[]];
 ke_sheet_card_save($source,$doc,0);
 wp_set_current_user($users[0]);$bootstrap=ke_pc_request('GET','bootstrap');ke_pc_assert($bootstrap->get_status()===200&&!$bootstrap->get_data()['permissions']['accessEditor'],'Customer bootstrap permissions');
 $catalog=ke_pc_request('GET','public-cards');ke_pc_assert(!in_array($source,array_column($catalog->get_data()['items'],'id'),true),'Private source leaked');
 ke_pc_assert(ke_pc_request('GET','public-cards/'.$source)->get_status()===404,'Private preview leaked');
 ke_pc_assert(ke_pc_request('POST','personal-cards',['sourceId'=>$source,'name'=>'QA owner'])->get_status()===404,'Private source copied');
 ke_pc_assert(ke_pc_request('GET','sheet-cards/'.$source)->get_status()>=400,'Customer accessed design API');
 wp_set_current_user($admin);$doc['public']=true;ke_sheet_card_save($source,$doc,1);
 wp_set_current_user($users[0]);$catalog=ke_pc_request('GET','public-cards');ke_pc_assert(in_array($source,array_column($catalog->get_data()['items'],'id'),true),'Published source absent');
 $view=ke_pc_request('GET','public-cards/'.$source);ke_pc_assert($view->get_status()===200&&$view->get_data()['card']['document']['name']==='QA personal source','Direct preview failed');ke_pc_assert(count(ke_pc_request('GET','personal-cards')->get_data()['items'])===0,'Preview created stored copy');
 $created=ke_pc_request('POST','personal-cards',['sourceId'=>$source,'name'=>'QA owner']);ke_pc_assert($created->get_status()===200,'Create failed: '.wp_json_encode($created->get_data()));$copy=$created->get_data();
 $body=['revision'=>1,'name'=>'QA edited','values'=>['qa-field'=>'Moja postać'],'talentContents'=>[]];$saved=ke_pc_request('PUT','personal-cards/'.$copy['id'],$body);ke_pc_assert($saved->get_status()===200,'Own save failed');
 ke_pc_assert($saved->get_data()['snapshot']['card']['document']['values']->{'qa-field'}==='Moja postać','Values lost');
 ke_pc_assert(ke_pc_request('PUT','personal-cards/'.$copy['id'],$body)->get_status()===409,'Conflict ignored');
 $body['revision']=2;$body['values']=['unknown'=>true];ke_pc_assert(ke_pc_request('PUT','personal-cards/'.$copy['id'],$body)->get_status()===400,'Unknown fields accepted');
 wp_set_current_user($users[1]);ke_pc_assert(ke_pc_request('GET','personal-cards/'.$copy['id'])->get_status()===404,'Other account read copy');ke_pc_assert(ke_pc_request('PUT','personal-cards/'.$copy['id'],$body)->get_status()===404,'Other account wrote copy');ke_pc_assert(count(ke_pc_request('GET','personal-cards')->get_data()['items'])===0,'Other account list leaked');
 wp_set_current_user($admin);ke_pc_assert(ke_sheet_card_read($source)['document']['name']==='QA personal source','Copy modified source');ke_pc_assert(wp_json_encode(ke_sheet_read($template)['template'])===$before,'Copy modified template');$doc['public']=false;ke_sheet_card_save($source,$doc,2);
 wp_set_current_user($users[0]);ke_pc_assert(ke_pc_request('POST','personal-cards',['sourceId'=>$source])->get_status()===404,'Unpublished source still copied');ke_pc_assert(ke_pc_request('GET','personal-cards/'.$copy['id'])->get_status()===200,'Unpublishing broke owned copy');
 wp_set_current_user(0);ke_pc_assert(ke_pc_request('GET','personal-cards')->get_status()>=400,'Anonymous owns access');ke_pc_assert(ke_pc_request('GET','public-cards')->get_status()>=400,'Anonymous catalogue access');
 echo "PASS: publication gate, customer bootstrap, private source denied, owner-only create/read/save/list, conflict and field validation, immutable source/template, unpublish keeps own copy, anonymous/design API denied.\n";
}finally{
 $wpdb->query('ROLLBACK');if($copy)ke_db_write('delete','personal_cards',['uuid'=>$copy['id']]);
 $id=(int)$wpdb->get_var($wpdb->prepare('SELECT id FROM '.ke_table('sheet_cards').' WHERE uuid=%s',$source));if($id){ke_db_write('delete','sheet_card_versions',['card_id'=>$id]);ke_db_write('delete','sheet_cards',['id'=>$id]);}
 $id=(int)$wpdb->get_var($wpdb->prepare('SELECT id FROM '.ke_table('templates').' WHERE uuid=%s',$template));if($id){ke_db_write('update','templates',['current_version_id'=>null],['id'=>$id]);ke_db_write('delete','template_versions',['template_id'=>$id]);ke_db_write('delete','templates',['id'=>$id]);}
 require_once ABSPATH.'wp-admin/includes/user.php';foreach($users as $id)wp_delete_user($id);wp_set_current_user($previous);
}
