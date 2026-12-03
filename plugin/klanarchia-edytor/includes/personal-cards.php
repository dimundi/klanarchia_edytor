<?php
if(!defined('ABSPATH'))exit;

function ke_can_use_cards(){return is_user_logged_in();}
function ke_personal_cards_init(){
    global $wpdb;require_once ABSPATH.'wp-admin/includes/upgrade.php';
    dbDelta('CREATE TABLE '.ke_table('personal_cards')." (
id bigint unsigned NOT NULL AUTO_INCREMENT,
uuid char(36) NOT NULL,
user_id bigint unsigned NOT NULL,
source_uuid char(36) NOT NULL,
name varchar(120) NOT NULL,
document longtext NOT NULL,
lock_version bigint unsigned NOT NULL DEFAULT 1,
created_at datetime NOT NULL,
updated_at datetime NOT NULL,
PRIMARY KEY  (id),
UNIQUE KEY uuid (uuid),
KEY owner_updated (user_id,updated_at)
) ENGINE=InnoDB ".$wpdb->get_charset_collate().';');
    if($wpdb->last_error)throw new RuntimeException('Personal card schema failed');
    update_option('ke_personal_cards_schema_version','1',false);
}
function ke_personal_cards_ready(){if(get_option('ke_personal_cards_schema_version')!=='1')throw new KE_Request_Error('Uruchom inicjalizację własnych kart.',503);}
function ke_public_card($id){$card=ke_sheet_card_read($id);if(empty($card['document']['public']))throw new KE_Request_Error('Karta nie jest udostępniona.',404);return $card;}
function ke_card_snapshot($id){
    $card=ke_public_card($id);$records=[];
    foreach(array_unique((array)($card['document']['talents']??[])) as $code){
        $r=ke_talent_record($code,$card['document']['language']);
        if(!$r['hasTranslation']&&$card['document']['language']!=='pl')$r=ke_talent_record($code,'pl');
        unset($r['settings']['editorialNotes']);
        $records[]=['id'=>$r['id'],'content'=>$r['content'],'settings'=>$r['settings'],'template'=>$r['template'],'versionCode'=>$r['versionCode']];
    }
    $request=new WP_REST_Request('GET');$request->set_param('language',$card['document']['language']);$palette=ke_catalogue_get($request)['data'];
    global $wpdb;$languageOptions=$wpdb->get_results('SELECT id,name,description FROM '.ke_table('world_languages').' WHERE active=1 ORDER BY name',ARRAY_A);foreach($languageOptions as &$option)$option['id']=(int)$option['id'];unset($option);
    return ['fingerprint'=>ke_card_pdf_fingerprint(['card'=>$card,'talentRecords'=>$records,'palette'=>['colours'=>$palette['colours'],'annotations'=>$palette['annotations']]]),'languageOptions'=>$languageOptions,'card'=>$card,'talentRecords'=>$records,'palette'=>['colours'=>$palette['colours'],'annotations'=>$palette['annotations']]];
}
function ke_personal_item($row){$snapshot=json_decode($row['document'],true);$snapshot['card']['document']['values']=(object)($snapshot['card']['document']['values']??[]);$snapshot['card']['document']['aspects']=(object)($snapshot['card']['document']['aspects']??[]);$snapshot['card']['document']['talents']=(object)($snapshot['card']['document']['talents']??[]);return ['id'=>$row['uuid'],'revision'=>(int)$row['lock_version'],'sourceId'=>$row['source_uuid'],'snapshot'=>$snapshot];}
function ke_personal_row($id,$lock=false){global $wpdb;ke_personal_cards_ready();ke_uuid($id);$row=$wpdb->get_row($wpdb->prepare('SELECT * FROM '.ke_table('personal_cards').' WHERE uuid=%s AND user_id=%d'.($lock?' FOR UPDATE':''),$id,get_current_user_id()),ARRAY_A);if(!$row)throw new KE_Request_Error('Nie znaleziono własnej karty.',404);return $row;}
function ke_personal_list($r){global $wpdb;ke_personal_cards_ready();$page=max(1,(int)$r->get_param('page'));$rows=$wpdb->get_results($wpdb->prepare('SELECT * FROM '.ke_table('personal_cards').' WHERE user_id=%d ORDER BY updated_at DESC,id DESC LIMIT 51 OFFSET %d',get_current_user_id(),($page-1)*50),ARRAY_A);return ['items'=>array_map('ke_personal_item',array_slice($rows,0,50)),'hasMore'=>count($rows)>50];}
function ke_public_cards_list($r){
    global $wpdb;$page=max(1,(int)$r->get_param('page'));
    $rows=$wpdb->get_results($wpdb->prepare('SELECT c.uuid,c.name,v.document FROM '.ke_table('sheet_cards').' c JOIN '.ke_table('sheet_card_versions')." v ON v.id=c.current_version_id AND v.card_id=c.id WHERE c.archived_at IS NULL AND JSON_EXTRACT(v.document,'$.public')=true ORDER BY c.name,c.id LIMIT 51 OFFSET %d",($page-1)*50),ARRAY_A);
    return ['items'=>array_map(function($row){$d=json_decode($row['document'],true);return ['id'=>$row['uuid'],'name'=>$row['name'],'description'=>$d['description'],'iconId'=>$d['iconId'],'folderId'=>$d['folderId']??'klanarchia','type'=>$d['type'],'pdfReady'=>ke_prepared_card_pdf($row['uuid'])['ready']];},array_slice($rows,0,50)),'hasMore'=>count($rows)>50];
}
function ke_personal_fields($snapshot){
    $allowed=[];foreach($snapshot['card']['template']['template']['components'] as $c){if($c['kind']==='trait')$allowed[$c['fieldId']]='trait';elseif($c['kind']==='advantageTokens')$allowed[$c['fieldId']]='digit3';elseif($c['kind']==='resources')$allowed[$c['fieldId']]='digit';elseif(in_array($c['kind'],['text','characterName','clan','scar','clanRelations','notableAspects'],true))$allowed[$c['fieldId']]='text';elseif(in_array($c['kind'],['heat','darkInstinct','aspectUses','experience','threat'],true))foreach($c['fieldIds'] as $key)$allowed[$key]='bool';elseif(in_array($c['kind'],['checkbox','aspect','language'],true))$allowed[$c['fieldId']]='bool';}
    foreach(array_merge((array)($snapshot['card']['document']['aspects']??[]),(array)($snapshot['card']['document']['languages']??[])) as $items)foreach($items as $a)$allowed[$a['fieldId']]='bool';return $allowed;
}
function ke_personal_create($r){
    global $wpdb;ke_personal_cards_ready();$b=$r->get_json_params();ke_uuid($b['sourceId']??null);
    $snapshot=ke_card_snapshot($b['sourceId']);$name=$b['name']??$snapshot['card']['document']['name'];ke_require_value(is_string($name)&&trim($name)!==''&&mb_strlen($name)<=120,'Podaj nazwę postaci (do 120 znaków).');$snapshot['card']['document']['name']=trim($name);$snapshot['card']['document']['public']=false;$snapshot['card']['document']['values']=(object)array_intersect_key((array)$snapshot['card']['document']['values'],ke_personal_fields($snapshot));
    $id=wp_generate_uuid4();$now=current_time('mysql',true);ke_db_write('insert','personal_cards',['uuid'=>$id,'user_id'=>get_current_user_id(),'source_uuid'=>$b['sourceId'],'name'=>trim($name),'document'=>wp_json_encode($snapshot,JSON_UNESCAPED_UNICODE),'lock_version'=>1,'created_at'=>$now,'updated_at'=>$now]);return ke_personal_item(ke_personal_row($id));
}
function ke_personal_save($r){
    global $wpdb;$b=$r->get_json_params();ke_db_query('START TRANSACTION');$row=ke_personal_row($r['uuid'],true);ke_require_value(is_int($b['revision']??null),'Nieprawidłowa rewizja.');if((int)$row['lock_version']!==$b['revision'])throw new KE_Request_Error('Karta została zmieniona w innym oknie. Otwórz ją ponownie.',409);
    $snapshot=json_decode($row['document'],true);$d=&$snapshot['card']['document'];$name=$b['name']??null;ke_require_value(is_string($name)&&trim($name)!==''&&mb_strlen($name)<=120,'Podaj nazwę postaci (do 120 znaków).');$d['name']=trim($name);
    $allowed=ke_personal_fields($snapshot);
    $values=$b['values']??[];ke_require_value(is_array($values)&&count($values)<=2000,'Nieprawidłowe wartości.');foreach($values as $key=>$v)ke_require_value(isset($allowed[$key])&&($allowed[$key]==='digit3'?is_string($v)&&preg_match('/^[0-3]$/D',$v):($allowed[$key]==='trait'?is_string($v)&&preg_match('/^[1-9]?$/D',$v):($allowed[$key]==='digit'?is_string($v)&&preg_match('/^[0-9]?$/D',$v):($allowed[$key]==='text'?is_string($v)&&mb_strlen($v)<=4000:is_bool($v))))),'Nieprawidłowe pole.');$d['values']=(object)$values;
    $texts=$b['talentContents']??[];ke_require_value(is_array($texts)&&count($texts)<=500,'Nieprawidłowe talenty.');$known=array_column($snapshot['talentRecords'],null,'id');foreach($texts as $code=>$content){ke_require_value(isset($known[$code])&&is_array($content),'Nieznany talent.');foreach(['title','flavor','mechanics','restriction'] as $key){$v=$content[$key]??null;ke_require_value(is_string($v)&&mb_strlen($v)<=20000,'Nieprawidłowa treść talentu.');$known[$code]['content'][$key]=$v;}}$snapshot['talentRecords']=array_values($known);
    ke_db_write('update','personal_cards',['name'=>$d['name'],'document'=>wp_json_encode($snapshot,JSON_UNESCAPED_UNICODE),'lock_version'=>$b['revision']+1,'updated_at'=>current_time('mysql',true)],['id'=>$row['id'],'user_id'=>get_current_user_id()]);$result=ke_personal_item(ke_personal_row($r['uuid']));ke_db_query('COMMIT');return $result;
}
function ke_snapshot_has_asset($snapshot,$id){$card=$snapshot['card']??$snapshot;if(($card['document']['iconId']??null)===$id)return true;foreach($card['template']['template']['components']??[] as $c)if($c['kind']==='image'&&($c['imageId']??null)===$id)return true;return false;}
function ke_can_read_card_asset($r){
    if(ke_can_access())return true;if(!ke_can_use_cards())return false;global $wpdb;$id=$r['uuid'];
    $rows=$wpdb->get_col('SELECT v.document FROM '.ke_table('sheet_cards').' c JOIN '.ke_table('sheet_card_versions')." v ON v.id=c.current_version_id WHERE c.archived_at IS NULL AND JSON_EXTRACT(v.document,'$.public')=true");
    foreach($rows as $json){$d=json_decode($json,true);if(($d['iconId']??null)===$id)return true;$card=['document'=>$d,'template'=>ke_sheet_read($d['templateId'])];if(ke_snapshot_has_asset($card,$id))return true;}
    if(get_option('ke_personal_cards_schema_version')==='1')foreach($wpdb->get_col($wpdb->prepare('SELECT document FROM '.ke_table('personal_cards').' WHERE user_id=%d',get_current_user_id())) as $json)if(ke_snapshot_has_asset(json_decode($json,true),$id))return true;
    return false;
}
add_action('rest_api_init',function(){
    foreach([['/public-cards/(?P<uuid>[a-f0-9-]{36})','GET',fn($r)=>ke_card_snapshot($r['uuid'])],['/public-cards','GET','ke_public_cards_list'],['/personal-cards','GET','ke_personal_list'],['/personal-cards','POST','ke_personal_create'],['/personal-cards/(?P<uuid>[a-f0-9-]{36})','GET',fn($r)=>ke_personal_item(ke_personal_row($r['uuid']))],['/personal-cards/(?P<uuid>[a-f0-9-]{36})','PUT','ke_personal_save']] as [$path,$method,$callback])register_rest_route('klanarchia-editor/v1',$path,['methods'=>$method,'permission_callback'=>'ke_can_use_cards','callback'=>fn($r)=>ke_api_run($callback,$r)]);
});
if(defined('WP_CLI')&&WP_CLI)WP_CLI::add_command('ke personal-cards-init',function(){try{ke_personal_cards_init();WP_CLI::success('Personal card storage ready.');}catch(Throwable $e){WP_CLI::error($e->getMessage());}});
