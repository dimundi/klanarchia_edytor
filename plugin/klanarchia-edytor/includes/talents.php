<?php
if (!defined('ABSPATH')) exit;
function ke_migrate_talents() {
 global $wpdb;
 if(in_array(get_option('ke_talents_schema_version'),['1','2','3','4','5'],true))return;
 if(get_option('ke_library_schema_version')!=='1')throw new RuntimeException('Initialize library first');
 require_once ABSPATH.'wp-admin/includes/upgrade.php';$charset=$wpdb->get_charset_collate();
 $schemas=[
 'talents'=>"id bigint unsigned NOT NULL AUTO_INCREMENT, uuid char(36) NOT NULL, category_id bigint unsigned NOT NULL, current_version_id bigint unsigned NULL, lock_version bigint unsigned NOT NULL DEFAULT 0, created_at datetime NOT NULL, created_by bigint unsigned NOT NULL, updated_at datetime NOT NULL, updated_by bigint unsigned NOT NULL, archived_at datetime NULL, PRIMARY KEY  (id), UNIQUE KEY uuid (uuid), KEY category_archived (category_id,archived_at,id)",
 'talent_versions'=>"id bigint unsigned NOT NULL AUTO_INCREMENT, talent_id bigint unsigned NOT NULL, version_no bigint unsigned NOT NULL, template_version_id bigint unsigned NOT NULL, schema_version int unsigned NOT NULL, document longtext NOT NULL, created_at datetime NOT NULL, created_by bigint unsigned NOT NULL, PRIMARY KEY  (id), UNIQUE KEY talent_version (talent_id,version_no), KEY template_version_id (template_version_id)",
 'talent_texts'=>"talent_version_id bigint unsigned NOT NULL, language varchar(2) NOT NULL, name varchar(200) NOT NULL, flavor_description longtext NOT NULL, description longtext NOT NULL, restriction_text varchar(200) NOT NULL, PRIMARY KEY  (talent_version_id,language), KEY language_name (language,name)",
 'talent_events'=>"id bigint unsigned NOT NULL AUTO_INCREMENT, talent_id bigint unsigned NOT NULL, actor_user_id bigint unsigned NOT NULL, occurred_at datetime NOT NULL, action varchar(20) NOT NULL, from_version_id bigint unsigned NULL, to_version_id bigint unsigned NOT NULL, changes longtext NOT NULL, PRIMARY KEY  (id), KEY talent_time (talent_id,occurred_at,id), KEY from_version_id (from_version_id), KEY to_version_id (to_version_id)"
 ];
 foreach($schemas as $table=>$body){$body=str_replace(', ',",\n",$body);dbDelta('CREATE TABLE '.ke_table($table)." (\n$body\n) ENGINE=InnoDB $charset;");if($wpdb->last_error)throw new RuntimeException('Talent schema failed');}
 foreach([['talents','category_id','talent_categories'],['talent_versions','talent_id','talents'],['talent_versions','template_version_id','template_versions'],['talent_texts','talent_version_id','talent_versions'],['talent_events','talent_id','talents'],['talent_events','from_version_id','talent_versions'],['talent_events','to_version_id','talent_versions']] as [$table,$column,$target]){
 $name='ke_'.substr(md5(ke_table($table).$column),0,20);
 if(!$wpdb->get_var($wpdb->prepare('SELECT CONSTRAINT_NAME FROM information_schema.TABLE_CONSTRAINTS WHERE CONSTRAINT_SCHEMA=DATABASE() AND TABLE_NAME=%s AND CONSTRAINT_NAME=%s',ke_table($table),$name)))ke_db_query('ALTER TABLE '.ke_table($table).' ADD CONSTRAINT '.$name.' FOREIGN KEY ('.$column.') REFERENCES '.ke_table($target).'(id) ON DELETE RESTRICT');
 }
 update_option('ke_talents_schema_version','1',false);
}
function ke_talents_ready(){if(get_option('ke_talents_schema_version')!=='5')throw new KE_Request_Error('Run talents migration first',503);}
function ke_talent_plain($v,$max,$required=false){ke_require_value(is_string($v)&&mb_strlen($v)<=$max&&!preg_match('/[\x00-\x08\x0b\x0c\x0e-\x1f]/',$v));if($required)ke_require_value(trim($v)!=='','Title is required');return $required?trim($v):$v;}
function ke_validate_talent($b){
 global $wpdb;ke_require_value(is_array($b));$c=$b['content']??null;$s=$b['settings']??null;ke_require_value(is_array($c)&&is_array($s));
 $factionCost=array_key_exists('factionCost',$s)?ke_validate_faction_cost($s['factionCost']):null;
 $factions=null;if(array_key_exists('factions',$s)){ke_require_value(is_array($s['factions'])&&array_is_list($s['factions'])&&count($s['factions'])<=4);$factions=[];foreach($s['factions'] as $faction){ke_require_value(in_array($faction,['soldaci','mechanisci','hanza','rytualisci'],true)&&!in_array($faction,$factions,true));$factions[]=$faction;}}
 $notes=array_key_exists('editorialNotes',$s)?ke_validate_editorial_notes($s['editorialNotes']):null;
 $comment=array_key_exists('developerComment',$s)?ke_talent_plain($s['developerComment'],10000):null;
 $content=['title'=>preg_replace('/^[\p{Z}\s]+|[\p{Z}\s]+$/u','',ke_talent_plain($c['title']??null,200)),'flavor'=>ke_talent_plain($c['flavor']??null,10000),'mechanics'=>ke_talent_plain($c['mechanics']??null,10000),'restriction'=>ke_talent_plain($c['restriction']??null,200)];
 $flags=[];foreach(['hexMark','cost','play','play2','gift','specialRules','nonRenewable','exclusive'] as $id)$flags[$id]=ke_bool($s['flags'][$id]??(in_array($id,['exclusive','play2'],true)?false:null));
 $usage=$s['usage']??null;ke_require_value(in_array($usage,['none','mission-one','mission-three','once'],true));$letters=[];$lines=[];
 foreach(['title','flavor','mechanics'] as $role){ke_require_value(isset($s['letterSpacing'])&&array_key_exists($role,$s['letterSpacing']));$v=$s['letterSpacing'][$role];$letters[$role]=$v===null?null:ke_number($v,-2,10);}
 foreach(['flavor','mechanics'] as $role){ke_require_value(isset($s['lineHeight'])&&array_key_exists($role,$s['lineHeight']));$v=$s['lineHeight'][$role];$lines[$role]=$v===null?null:ke_number($v,.75,3);}
 return ['status'=>array_key_exists('status',$b)?ke_talent_status($b['status']):null,'categoryId'=>ke_uuid($b['categoryId']??null),'content'=>$content,'settings'=>['templateId'=>ke_uuid($s['templateId']??null),'flags'=>$flags,'action'=>ke_bool($s['action']??null),'usage'=>$usage,'cost'=>ke_number($s['cost']??null,0,10,true),'letterSpacing'=>$letters,'lineHeight'=>$lines]+($comment!==null?['developerComment'=>$comment]:[])+($notes!==null?['editorialNotes'=>$notes]:[])+(array_key_exists('factionCost',$s)?['factionCost'=>$factionCost]:[])+($factions!==null?['factions'=>$factions]:[])];
}
function ke_talent_record($code,$language){return ke_card_read_cached('talent:'.$code.':'.$language,fn()=>ke_talent_record_uncached($code,$language));}
function ke_talent_record_uncached($code,$language){
 global $wpdb;ke_talents_ready();
 $row=$wpdb->get_row($wpdb->prepare('SELECT t.*,c.uuid AS category_uuid,v.status,v.document,v.version_day,v.day_serial,v.created_at AS version_date,v.created_by AS version_author,v.template_id FROM '.ke_table('talents').' t JOIN '.ke_table('talent_categories').' c ON c.id=t.category_id JOIN '.ke_table('talent_versions').' v ON v.id=t.current_version_id AND v.talent_id=t.id WHERE t.code=%s AND t.archived_at IS NULL',$code),ARRAY_A);
 if(!$row)throw new KE_Request_Error('Talent not found',404);
 $text=$wpdb->get_row($wpdb->prepare('SELECT * FROM '.ke_table('talent_texts').' WHERE talent_version_id=%d AND language=%s',$row['current_version_id'],$language),ARRAY_A);
 $template=$wpdb->get_row($wpdb->prepare('SELECT v.*,t.uuid FROM '.ke_table('template_versions').' v JOIN '.ke_table('templates').' t ON t.id=v.template_id WHERE t.id=%d AND v.id=t.current_version_id',$row['template_id']),ARRAY_A);
 return ['order'=>(int)$row['sort_order'],'id'=>$row['code'],'status'=>$row['status'],'versionCode'=>ke_talent_version_code($row['code'],$row['version_day'],$row['day_serial']),'revision'=>(int)$row['lock_version'],'categoryId'=>$row['category_uuid'],'content'=>['title'=>$text['name']??'','flavor'=>$text['flavor_description']??'','mechanics'=>$text['description']??'','restriction'=>$text['restriction_text']??''],'hasTranslation'=>(bool)$text,'settings'=>ke_live_talent_settings($row['document'],$template['uuid']),'template'=>['id'=>$template['uuid'],'revision'=>(int)$template['version_no'],'createdAt'=>$template['created_at'].'Z','updatedAt'=>$template['created_at'].'Z','template'=>ke_card_read_cached('talent-template:'.$template['id'],fn()=>ke_validate_template(json_decode($template['document'],true)))],'updatedAt'=>str_replace(' ','T',$row['updated_at']).'Z','validation'=>ke_talent_reports([(int)$row['current_version_id']],$language)[(int)$row['current_version_id']]];
}
function ke_talent_get($r){global $wpdb;ke_db_query('START TRANSACTION WITH CONSISTENT SNAPSHOT');$result=ke_talent_record(ke_talent_code($r['code']),ke_api_language($r));ke_db_query('COMMIT');return $result;}
function ke_talents_list($r){
 global $wpdb;ke_talents_ready();$category=ke_uuid($r->get_param('category'));$page=max(1,(int)$r->get_param('page'));$offset=($page-1)*100;$lang=ke_api_language($r);
 $rows=$wpdb->get_results($wpdb->prepare('SELECT t.sort_order AS talent_order,t.code AS id,v.status,v.version_day,v.day_serial,t.lock_version AS revision,t.current_version_id,tpl.current_version_id AS template_version_id,tpl.uuid AS template_uuid,t.updated_at,c.uuid AS categoryId,COALESCE(x.name,pl.name) AS name,COALESCE(x.flavor_description,pl.flavor_description) AS flavor,COALESCE(x.description,pl.description) AS mechanics,COALESCE(x.restriction_text,pl.restriction_text) AS restriction_text,v.document AS settings,x.language AS translation_language FROM '.ke_table('talents').' t JOIN '.ke_table('talent_versions').' v ON v.id=t.current_version_id AND v.talent_id=t.id JOIN '.ke_table('templates').' tpl ON tpl.id=v.template_id JOIN '.ke_table('talent_categories').' c ON c.id=t.category_id LEFT JOIN '.ke_table('talent_categories').' p ON p.id=c.parent_id LEFT JOIN '.ke_table('talent_texts').' x ON x.talent_version_id=t.current_version_id AND x.language=%s LEFT JOIN '.ke_table('talent_texts')." pl ON pl.talent_version_id=t.current_version_id AND pl.language='pl' WHERE t.archived_at IS NULL AND (c.uuid=%s OR p.uuid=%s) ORDER BY t.sort_order,t.id LIMIT 101 OFFSET %d",$lang,$category,$category,$offset),ARRAY_A);
 $result=ke_talent_rows_payload(array_slice($rows,0,100),$lang);$result['hasMore']=count($rows)>100;return $result;
}
function ke_talent_rows_payload($rows,$lang){
 global $wpdb;
 $reports=ke_talent_reports(array_column($rows,'current_version_id'),$lang);
 // Send each current template once.
 $template_ids=array_values(array_unique(array_map('intval',array_column($rows,'template_version_id'))));$templates=[];
 if($template_ids)foreach($wpdb->get_results('SELECT v.*,t.uuid FROM '.ke_table('template_versions').' v JOIN '.ke_table('templates').' t ON t.id=v.template_id WHERE v.id IN ('.implode(',',$template_ids).')',ARRAY_A)as$template)$templates[]=['id'=>$template['uuid'],'revision'=>(int)$template['version_no'],'createdAt'=>str_replace(' ','T',$template['created_at']).'Z','updatedAt'=>str_replace(' ','T',$template['created_at']).'Z','template'=>ke_validate_template(json_decode($template['document'],true))];
 return ['items'=>array_map(function($row)use($reports){$row['order']=(int)$row['talent_order'];unset($row['talent_order']);$row['versionCode']=ke_talent_version_code($row['id'],$row['version_day'],$row['day_serial']);unset($row['version_day'],$row['day_serial']);$row['content']=['title'=>$row['name']??'','flavor'=>$row['flavor']??'','mechanics'=>$row['mechanics']??'','restriction'=>$row['restriction_text']??''];$row['settings']=ke_live_talent_settings($row['settings'],$row['template_uuid']);unset($row['template_uuid']);$row['hasTranslation']=$row['translation_language']!==null;unset($row['flavor'],$row['mechanics'],$row['restriction_text'],$row['translation_language']);$row['revision']=(int)$row['revision'];$row['updatedAt']=str_replace(' ','T',$row['updated_at']).'Z';$row['validation']=$reports[(int)$row['current_version_id']];unset($row['updated_at'],$row['current_version_id'],$row['template_version_id']);return $row;},$rows),'templates'=>$templates];
}
function ke_talents_batch($r){
 global $wpdb;ke_talents_ready();$lang=ke_api_language($r);$body=$r->get_json_params();$codes=$body['codes']??null;
 ke_require_value(is_array($codes)&&array_is_list($codes)&&count($codes)>=1&&count($codes)<=5000);
 $codes=array_map('ke_talent_code',$codes);ke_require_value(count(array_unique($codes))===count($codes));
 ke_db_query('START TRANSACTION WITH CONSISTENT SNAPSHOT');
 $rows=$wpdb->get_results($wpdb->prepare('SELECT t.sort_order AS talent_order,t.code AS id,v.status,v.version_day,v.day_serial,t.lock_version AS revision,t.current_version_id,tpl.current_version_id AS template_version_id,tpl.uuid AS template_uuid,t.updated_at,c.uuid AS categoryId,x.name AS name,x.flavor_description AS flavor,x.description AS mechanics,x.restriction_text AS restriction_text,v.document AS settings,x.language AS translation_language FROM '.ke_table('talents').' t JOIN '.ke_table('talent_versions').' v ON v.id=t.current_version_id AND v.talent_id=t.id JOIN '.ke_table('templates').' tpl ON tpl.id=v.template_id JOIN '.ke_table('talent_categories').' c ON c.id=t.category_id LEFT JOIN '.ke_table('talent_texts').' x ON x.talent_version_id=t.current_version_id AND x.language=%s WHERE t.archived_at IS NULL AND t.code IN ('.implode(',',array_fill(0,count($codes),'%s')).')',$lang,...$codes),ARRAY_A);
 if(count($rows)!==count($codes))throw new KE_Request_Error('Some talents are unavailable',404);
 $by_code=array_column($rows,null,'id');$rows=array_map(fn($code)=>$by_code[$code],$codes);
 $result=ke_talent_rows_payload($rows,$lang);
 $templates=array_column($result['templates'],null,'id');foreach($result['items'] as $item)if(!isset($templates[$item['settings']['templateId']]))throw new KE_Request_Error('Template unavailable',404);
 ke_db_query('COMMIT');return $result;
}

function ke_talent_put($r){
 global $wpdb;ke_talents_ready();$route=$r->get_url_params();$code=isset($route['code'])?ke_talent_code($route['code']):null;$body=$r->get_json_params();$expected=(int)ke_number($body['revision']??null,0,PHP_INT_MAX,true);$lang=ke_api_language($r);
 ke_db_query('START TRANSACTION');$wpdb->get_var('SELECT id FROM '.ke_table('catalogue_state').' WHERE id=1 FOR UPDATE');$data=ke_validate_talent($body);$settings=$data['settings'];
 $existing=$code?$wpdb->get_row($wpdb->prepare('SELECT * FROM '.ke_table('talents').' WHERE code=%s FOR UPDATE',$code),ARRAY_A):null;if($code&&!$existing)throw new KE_Request_Error('Talent not found',404);if(!$code)$code=ke_generate_talent_code();
 if(($existing&&(int)$existing['lock_version']!==$expected)||(!$existing&&$expected!==0))throw new KE_Request_Error('Talent changed; reopen before saving',409);
 if($existing&&!array_key_exists('factionCost',$body['settings'])){$previousSettings=json_decode($wpdb->get_var($wpdb->prepare('SELECT document FROM '.ke_table('talent_versions').' WHERE id=%d',$existing['current_version_id'])),true);if(array_key_exists('factionCost',$previousSettings))$settings['factionCost']=$previousSettings['factionCost'];}
 if($existing&&!array_key_exists('factions',$body['settings'])){$previousSettings=json_decode($wpdb->get_var($wpdb->prepare('SELECT document FROM '.ke_table('talent_versions').' WHERE id=%d',$existing['current_version_id'])),true);if(array_key_exists('factions',$previousSettings))$settings['factions']=$previousSettings['factions'];}
 if($existing&&!array_key_exists('developerComment',$body['settings'])){$previousComment=json_decode($wpdb->get_var($wpdb->prepare('SELECT document FROM '.ke_table('talent_versions').' WHERE id=%d',$existing['current_version_id'])),true)['developerComment']??null;if($previousComment!==null)$settings['developerComment']=$previousComment;}
 if($existing&&!array_key_exists('editorialNotes',$body['settings'])){$previousNotes=json_decode($wpdb->get_var($wpdb->prepare('SELECT document FROM '.ke_table('talent_versions').' WHERE id=%d',$existing['current_version_id'])),true)['editorialNotes']??null;if($previousNotes!==null)$settings['editorialNotes']=$previousNotes;}
 if($existing&&$existing['archived_at']!==null)throw new KE_Request_Error('Talent is archived',409);
 $category=$wpdb->get_row($wpdb->prepare('SELECT id,parent_id FROM '.ke_table('talent_categories').' WHERE uuid=%s AND archived_at IS NULL',$data['categoryId']),ARRAY_A);ke_require_value($category&&$category['parent_id']!==null,'Choose a subgroup');
 $template=$wpdb->get_row($wpdb->prepare("SELECT id,current_version_id FROM ".ke_table('templates')." WHERE uuid=%s AND kind='talent_card' AND archived_at IS NULL",$settings['templateId']),ARRAY_A);ke_require_value((bool)$template,'Template not found');$tv=(int)$template['current_version_id'];
 $oldstatus=$existing?$wpdb->get_var($wpdb->prepare('SELECT status FROM '.ke_table('talent_versions').' WHERE id=%d',$existing['current_version_id'])):null;$status=$data['status']??$oldstatus??'dev';
 $now=current_time('mysql',true);$actor=get_current_user_id();$revision=$expected+1;
 if(!$existing){ke_db_write('insert','talents',['code'=>$code,'category_id'=>(int)$category['id'],'created_at'=>$now,'created_by'=>$actor,'updated_at'=>$now,'updated_by'=>$actor]);$id=(int)$wpdb->insert_id;}else $id=(int)$existing['id'];
 $requestedOrder=array_key_exists('order',$body)?(int)ke_number($body['order'],1,1000000,true):null;
 $ordering=ke_assign_talent_order($id,$existing?(int)$existing['category_id']:null,(int)$category['id'],$requestedOrder);
 $day=ke_talent_version_day($now);$serial=ke_next_talent_day_serial($id,$day);
 ke_db_write('insert','talent_versions',['status'=>$status,'talent_id'=>$id,'version_day'=>$day,'day_serial'=>$serial,'version_no'=>$revision,'template_id'=>(int)$template['id'],'template_version_id'=>(int)$tv,'schema_version'=>1,'document'=>wp_json_encode($settings,JSON_UNESCAPED_UNICODE),'created_at'=>$now,'created_by'=>$actor]);$version=(int)$wpdb->insert_id;
 if($existing)ke_db_query($wpdb->prepare('INSERT INTO '.ke_table('talent_texts').' (talent_version_id,language,name,flavor_description,description,restriction_text) SELECT %d,language,name,flavor_description,description,restriction_text FROM '.ke_table('talent_texts').' WHERE talent_version_id=%d AND language<>%s',$version,$existing['current_version_id'],$lang));
 ke_db_write('insert','talent_texts',['talent_version_id'=>$version,'language'=>$lang,'name'=>$data['content']['title'],'flavor_description'=>$data['content']['flavor'],'description'=>$data['content']['mechanics'],'restriction_text'=>$data['content']['restriction']]);
 ke_store_talent_check($version,$lang,$data['content'],$body['validation']??null);
 $changes=['validation'];if(!$existing||(int)$existing['sort_order']!==$ordering['position']||(int)$existing['category_id']!==(int)$category['id'])$changes[]='order';if($oldstatus!==$status)$changes[]='status';$previous=$existing?json_decode($wpdb->get_var($wpdb->prepare('SELECT document FROM '.ke_table('talent_versions').' WHERE id=%d',$existing['current_version_id'])),true):[];unset($previous['templateRevision']);
 foreach($settings as $key=>$value)if(!array_key_exists($key,$previous)||$previous[$key]!==$value)$changes[]='settings.'.$key;
 $oldtext=$existing?$wpdb->get_row($wpdb->prepare('SELECT * FROM '.ke_table('talent_texts').' WHERE talent_version_id=%d AND language=%s',$existing['current_version_id'],$lang),ARRAY_A):null;
 foreach(['title'=>'name','flavor'=>'flavor_description','mechanics'=>'description','restriction'=>'restriction_text'] as $key=>$column)if(!$oldtext||$oldtext[$column]!==$data['content'][$key])$changes[]=$lang.'.'.$key;
 if(!$existing||(int)$existing['category_id']!==(int)$category['id'])$changes[]='category';
 ke_db_write('insert','talent_events',['talent_id'=>$id,'actor_user_id'=>$actor,'occurred_at'=>$now,'action'=>$existing?'save':'create','from_version_id'=>$existing['current_version_id']??null,'to_version_id'=>$version,'changes'=>wp_json_encode(['fields'=>$changes,'order'=>['from'=>$existing?(int)$existing['sort_order']:null,'to'=>$ordering['position'],'shifted'=>$ordering['shifted']],'categoryId'=>$data['categoryId'],'status'=>['from'=>$oldstatus,'to'=>$status]],JSON_UNESCAPED_UNICODE)]);
 ke_db_write('update','talents',['category_id'=>(int)$category['id'],'current_version_id'=>$version,'lock_version'=>$revision,'updated_at'=>$now,'updated_by'=>$actor],['id'=>$id]);
 $result=ke_talent_record($code,$lang);ke_db_query('COMMIT');return $result;
}
function ke_talent_history($r){
 global $wpdb;ke_talents_ready();$code=ke_talent_code($r['code']);$id=$wpdb->get_var($wpdb->prepare('SELECT id FROM '.ke_table('talents').' WHERE code=%s AND archived_at IS NULL',$code));if(!$id)throw new KE_Request_Error('Talent not found',404);
 $page=max(1,(int)$r->get_param('page'));$rows=$wpdb->get_results($wpdb->prepare('SELECT e.occurred_at,e.actor_user_id,e.action,e.changes,v.version_no,v.version_day,v.day_serial FROM '.ke_table('talent_events').' e JOIN '.ke_table('talent_versions').' v ON v.id=e.to_version_id WHERE e.talent_id=%d ORDER BY e.id DESC LIMIT 101 OFFSET %d',$id,($page-1)*100),ARRAY_A);
 return ['items'=>array_map(function($row)use($code){$user=get_userdata((int)$row['actor_user_id']);return ['versionCode'=>ke_talent_version_code($code,$row['version_day'],$row['day_serial']),'revision'=>(int)$row['version_no'],'createdAt'=>str_replace(' ','T',$row['occurred_at']).'Z','author'=>$user?$user->display_name:'#'.$row['actor_user_id'],'action'=>$row['action'],'changes'=>json_decode($row['changes'],true)['fields']??[],'statusChange'=>json_decode($row['changes'],true)['status']??null];},array_slice($rows,0,100)),'hasMore'=>count($rows)>100];
}
add_action('rest_api_init',function(){foreach([['/talents/batch','POST','ke_talents_batch'],['/talents','GET','ke_talents_list'],['/talents','POST','ke_talent_put'],['/talents/(?P<code>'.KE_TALENT_CODE_PATTERN.')','GET','ke_talent_get'],['/talents/(?P<code>'.KE_TALENT_CODE_PATTERN.')','PUT','ke_talent_put'],['/talents/(?P<code>'.KE_TALENT_CODE_PATTERN.')/history','GET','ke_talent_history']] as [$path,$method,$callback])register_rest_route('klanarchia-editor/v1',$path,['methods'=>$method,'permission_callback'=>'ke_can_access','callback'=>function($r)use($callback){return ke_api_run($callback,$r);}]);});
if(defined('WP_CLI')&&WP_CLI)WP_CLI::add_command('ke talents-init',function(){if(!ke_can_access())WP_CLI::error('Administrator required');try{ke_migrate_talents();ke_migrate_talent_codes();ke_migrate_talent_status();ke_migrate_live_talent_templates();ke_migrate_talent_order();WP_CLI::success('Talent schema ready.');}catch(Throwable $e){WP_CLI::error($e->getMessage());}});

// Lightweight catalogue for selection; no card documents or rendering payloads.
function ke_talent_selection_index($r){
 global $wpdb;ke_talents_ready();$lang=ke_api_language($r);
 $rows=$wpdb->get_results($wpdb->prepare("SELECT t.code AS id,c.uuid AS categoryId,COALESCE(x.name,pl.name,'') AS name,t.sort_order AS position FROM ".ke_table('talents').' t JOIN '.ke_table('talent_categories').' c ON c.id=t.category_id JOIN '.ke_table('talent_versions').' v ON v.id=t.current_version_id LEFT JOIN '.ke_table('talent_texts').' x ON x.talent_version_id=v.id AND x.language=%s LEFT JOIN '.ke_table('talent_texts')." pl ON pl.talent_version_id=v.id AND pl.language='pl' WHERE t.archived_at IS NULL AND c.archived_at IS NULL ORDER BY t.category_id,t.sort_order,t.id",$lang),ARRAY_A);
 if($wpdb->last_error)throw new RuntimeException('Selection index failed');return ['items'=>$rows];
}
add_action('rest_api_init',function(){register_rest_route('klanarchia-editor/v1','/talents/selection-index',['methods'=>'GET','permission_callback'=>'ke_can_access','callback'=>function($r){return ke_api_run('ke_talent_selection_index',$r);}]);});
