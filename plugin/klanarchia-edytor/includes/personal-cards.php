<?php
if(!defined('ABSPATH'))exit;

function ke_can_use_cards(){return true;}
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
function ke_card_snapshot($id){return ke_card_read_scope(fn()=>ke_card_read_cached('snapshot:'.$id,fn()=>ke_card_snapshot_uncached($id)));}
function ke_card_snapshot_uncached($id){
    $card=ke_public_card($id);$records=[];
    foreach(array_unique((array)($card['document']['talents']??[])) as $code){
        $r=ke_talent_record($code,$card['document']['language']);
        if(!$r['hasTranslation']&&$card['document']['language']!=='pl')$r=ke_talent_record($code,'pl');
        unset($r['settings']['editorialNotes'],$r['settings']['developerComment']);
        $records[]=['id'=>$r['id'],'content'=>$r['content'],'settings'=>$r['settings'],'template'=>$r['template'],'versionCode'=>$r['versionCode']];
    }
    $request=new WP_REST_Request('GET');$request->set_param('language',$card['document']['language']);$palette=ke_catalogue_get($request)['data'];
    global $wpdb;$languageOptions=$wpdb->get_results('SELECT id,name,description FROM '.ke_table('world_languages').' WHERE active=1 ORDER BY name',ARRAY_A);foreach($languageOptions as &$option)$option['id']=(int)$option['id'];unset($option);
    return ['fingerprint'=>ke_card_pdf_fingerprint(['card'=>$card,'talentRecords'=>$records,'palette'=>['colours'=>$palette['colours'],'annotations'=>$palette['annotations']]]),'languageOptions'=>$languageOptions,'card'=>$card,'talentRecords'=>$records,'palette'=>['colours'=>$palette['colours'],'annotations'=>$palette['annotations']]];
}
function ke_personal_item($row){$snapshot=json_decode($row['document'],true);$snapshot['card']['document']['values']=(object)($snapshot['card']['document']['values']??[]);$snapshot['card']['document']['aspects']=(object)($snapshot['card']['document']['aspects']??[]);$snapshot['card']['document']['talents']=(object)($snapshot['card']['document']['talents']??[]);$snapshot['card']['document']['languages']=(object)($snapshot['card']['document']['languages']??[]);$snapshot['card']['personalName']=$row['name'];return ['id'=>$row['uuid'],'revision'=>(int)$row['lock_version'],'sourceId'=>$row['source_uuid'],'snapshot'=>$snapshot];}
function ke_personal_row($id,$lock=false){global $wpdb;ke_personal_cards_ready();ke_uuid($id);$row=$wpdb->get_row($wpdb->prepare('SELECT * FROM '.ke_table('personal_cards').' WHERE uuid=%s AND user_id=%d'.($lock?' FOR UPDATE':''),$id,get_current_user_id()),ARRAY_A);if(!$row)throw new KE_Request_Error('Nie znaleziono własnej karty.',404);return $row;}
function ke_personal_list($r){global $wpdb;ke_personal_cards_ready();$page=max(1,(int)$r->get_param('page'));$rows=$wpdb->get_results($wpdb->prepare('SELECT * FROM '.ke_table('personal_cards').' WHERE user_id=%d ORDER BY updated_at DESC,id DESC LIMIT 51 OFFSET %d',get_current_user_id(),($page-1)*50),ARRAY_A);return ['items'=>array_map('ke_personal_item',array_slice($rows,0,50)),'hasMore'=>count($rows)>50];}
function ke_card_catalogue_icons($cards){
    $icons=[];$bytes=0;
    foreach($cards as $card){$id=$card['iconId'];if(!$id||isset($icons[$id]))continue;$row=ke_sheet_asset_row($id);if($row['mime_type']!=='image/svg+xml'||(int)$row['byte_size']>128*1024||$bytes+(int)$row['byte_size']>2*1024*1024)continue;try{$data=file_get_contents(ke_sheet_asset_file($row));if($data===false)continue;$icons[$id]='data:image/svg+xml;base64,'.base64_encode($data);$bytes+=strlen($data);}catch(Throwable $e){continue;}}
    return (object)$icons;
}
function ke_public_cards_list($r){return ke_card_read_scope(function()use($r){$result=ke_public_cards_list_uncached($r);if($r->get_param('folders')==='1')$result['folders']=ke_card_folders_get()['items'];if($r->get_param('icons')==='1')$result['icons']=ke_card_catalogue_icons($result['items']);return $result;});}
function ke_public_cards_list_uncached($r){
    $checkPdf=$r->get_param('pdfStatus')==='1';if($checkPdf&&!ke_can_access())throw new KE_Request_Error('Brak uprawnień do sprawdzania aktualności PDF.',403);
    global $wpdb;$page=max(1,(int)$r->get_param('page'));
    $rows=$wpdb->get_results($wpdb->prepare('SELECT c.uuid,c.name,v.document FROM '.ke_table('sheet_cards').' c JOIN '.ke_table('sheet_card_versions')." v ON v.id=c.current_version_id AND v.card_id=c.id WHERE c.archived_at IS NULL AND JSON_EXTRACT(v.document,'$.public')=true ORDER BY c.name,c.id LIMIT 51 OFFSET %d",($page-1)*50),ARRAY_A);
    $templates=[];return ['items'=>array_map(function($row)use(&$templates,$checkPdf){$d=json_decode($row['document'],true);$template=$templates[$d['templateId']]??=ke_sheet_read($d['templateId']);$pdf=$checkPdf?ke_card_pdf_status($row['uuid']):ke_latest_card_pdf($row['uuid']);return ['id'=>$row['uuid'],'name'=>ke_sheet_card_display_name($d,$template['template']),'description'=>$d['description'],'iconId'=>$d['iconId'],'folderId'=>$d['folderId']??'klanarchia','type'=>($d['type']==='character'?'klanarchia':$d['type']),'pdfReady'=>$pdf['ready'],...($checkPdf?['pdfStatus'=>$pdf['status']]:[])];},array_slice($rows,0,50)),'hasMore'=>count($rows)>50];
}
function ke_personal_fields($snapshot){
    $allowed=[];foreach($snapshot['card']['template']['template']['components'] as $c){if(in_array($c['kind'],['talent','darkGift'],true))$allowed['talent_'.$c['id'].'_available']='bool';if($c['kind']==='trait')$allowed[$c['fieldId']]='trait';elseif($c['kind']==='advantageTokens')$allowed[$c['fieldId']]='digit3';elseif(ke_sheet_number_max($c['kind'])===10)$allowed[$c['fieldId']]='digit10';elseif($c['kind']==='resources')$allowed[$c['fieldId']]='digit';elseif($c['kind']==='cardName')$allowed[$c['fieldId']]='nameForm';elseif(ke_sheet_text_kind($c['kind']))$allowed[$c['fieldId']]='text';elseif(ke_sheet_checkbox_count($c['kind']))foreach($c['fieldIds'] as $key)$allowed[$key]='bool';elseif(in_array($c['kind'],['checkbox','aspect','language'],true))$allowed[$c['fieldId']]='bool';}
    foreach(array_merge((array)($snapshot['card']['document']['aspects']??[]),(array)($snapshot['card']['document']['languages']??[])) as $items)foreach($items as $a)$allowed[$a['fieldId']]='bool';return $allowed;
}
function ke_personal_apply_payload($snapshot,$b){
    ke_require_value(is_array($b),'Nieprawidłowa karta.');
    $name=$b['name']??$snapshot['card']['document']['name'];
    ke_require_value(is_string($name)&&trim($name)!==''&&mb_strlen($name)<=120,'Podaj nazwę postaci (do 120 znaków).');
    $d=&$snapshot['card']['document'];$d['name']=trim($name);$d['public']=false;
    $components=$snapshot['card']['template']['template']['components'];
    if(array_key_exists('languages',$b)){
        $languages=$b['languages'];ke_require_value(is_array($languages)&&count($languages)<=500,'Nieprawidłowe języki.');
        $areas=[];foreach($components as $c)if($c['kind']==='languages')$areas[$c['id']]=$c;
        $options=array_column($snapshot['languageOptions']??[],null,'id');
        foreach((array)($d['languages']??[]) as $items)foreach($items as $entry)if($entry['recordId']>0&&!isset($options[$entry['recordId']]))$options[$entry['recordId']]=['id'=>$entry['recordId'],'name'=>$entry['text'],'description'=>$entry['description']??''];
        $fixed=json_decode(wp_json_encode($snapshot),true);$fixed['card']['document']['languages']=[];$reserved=ke_personal_fields($fixed);$seen=[];$clean=[];
        foreach($languages as $area=>$items){
            ke_require_value(isset($areas[$area])&&is_array($items)&&array_is_list($items)&&count($items)<=100,'Nieprawidłowe pole języków.');$clean[$area]=[];$records=[];
            foreach($items as $entry){
                ke_require_value(is_array($entry)&&is_int($entry['recordId']??null),'Nieprawidłowy język.');
                $field=ke_sheet_key($entry['fieldId']??null);ke_require_value(!isset($reserved[$field])&&!isset($seen[$field]),'Powtórzone pole języka.');$seen[$field]=true;
                if(($entry['custom']??false)===true){
                    ke_uuid($field);$text=$entry['text']??null;ke_require_value($entry['recordId']===0&&is_string($text)&&trim($text)!==''&&mb_strlen($text)<=120,'Podaj nazwę własnego języka (do 120 znaków).');
                    $clean[$area][]=['fieldId'=>$field,'recordId'=>0,'text'=>trim($text),'custom'=>true,'short'=>true];
                }else{
                    $record=$entry['recordId'];ke_require_value(isset($options[$record])&&!isset($records[$record])&&$field===$areas[$area]['fieldId'].'_'.$record,'Nieznany język lub nieprawidłowe pole.');$records[$record]=true;
                    $short=$entry['short']??false;ke_require_value(is_bool($short),'Nieprawidłowa opcja skrótu języka.');
                    $clean[$area][]=['fieldId'=>$field,'recordId'=>$record,'text'=>$options[$record]['name'],'description'=>$options[$record]['description'],'short'=>$short];
                }
            }
        }
        $d['languages']=$clean;
    }
    if(array_key_exists('talents',$b)){
        $submitted=$b['talents'];ke_require_value(is_array($submitted)&&count($submitted)<=500,'Nieprawidłowe talenty.');
        $slots=[];foreach($components as $c)if(in_array($c['kind'],['talent','darkGift'],true))$slots[$c['id']]=$c['kind'];
        $previous=(array)$d['talents'];$records=array_column($snapshot['talentRecords'],null,'id');
        foreach($slots as $slot=>$kind)if($kind==='talent')ke_require_value(($submitted[$slot]??null)===($previous[$slot]??null),'Nie można zmienić zwykłych talentów tej karty.');
        foreach($submitted as $slot=>$code){
            ke_require_value(isset($slots[$slot])&&is_string($code),'Nieprawidłowe miejsce talentu.');ke_talent_code($code);
            if($code!==($previous[$slot]??null)){
                ke_require_value($slots[$slot]==='darkGift','Wybierz Dar Ciemności.');ke_sheet_require_dark_gift($code,!ke_can_access());
                $record=ke_talent_record($code,$d['language']);if(!$record['hasTranslation']&&$d['language']!=='pl')$record=ke_talent_record($code,'pl');unset($record['settings']['editorialNotes'],$record['settings']['developerComment']);
                $records[$code]=['id'=>$record['id'],'content'=>$record['content'],'settings'=>$record['settings'],'template'=>$record['template'],'versionCode'=>$record['versionCode']];
            }
            ke_require_value(isset($records[$code]),'Brak danych talentu.');
        }
        $d['talents']=$submitted;$snapshot['talentRecords']=array_values(array_intersect_key($records,array_flip(array_values($submitted))));
    }
    $allowed=ke_personal_fields($snapshot);$values=$b['values']??array_intersect_key((array)$d['values'],$allowed);
    ke_require_value(is_array($values)&&count($values)<=2000,'Nieprawidłowe wartości.');
    foreach($values as $key=>$v){
        ke_require_value(isset($allowed[$key]),'Nieprawidłowe pole.');
        $valid=match($allowed[$key]){'nameForm'=>in_array($v,['masculine','feminine'],true),'digit10'=>is_string($v)&&preg_match('/^(?:[0-9]|10)?$/D',$v),'digit3'=>is_string($v)&&preg_match('/^[0-3]$/D',$v),'trait'=>is_string($v)&&preg_match('/^[1-9]?$/D',$v),'digit'=>is_string($v)&&preg_match('/^[0-9]?$/D',$v),'text'=>is_string($v)&&mb_strlen($v)<=4000,'bool'=>is_bool($v),default=>false};
        ke_require_value((bool)$valid,'Nieprawidłowa wartość pola.');
    }
    $d['values']=(object)$values;
    $texts=$b['talentContents']??[];ke_require_value(is_array($texts)&&count($texts)<=500,'Nieprawidłowe talenty.');$known=array_column($snapshot['talentRecords'],null,'id');
    foreach($texts as $code=>$content){ke_require_value(isset($known[$code])&&is_array($content),'Nieznany talent.');foreach(['title','flavor','mechanics','restriction'] as $key){$v=$content[$key]??null;ke_require_value(is_string($v)&&mb_strlen($v)<=20000,'Nieprawidłowa treść talentu.');$known[$code]['content'][$key]=$v;}}
    $snapshot['talentRecords']=array_values($known);return $snapshot;
}
function ke_personal_create($r){
    global $wpdb;ke_personal_cards_ready();$b=$r->get_json_params();ke_uuid($b['sourceId']??null);
    $snapshot=ke_card_snapshot($b['sourceId']);
    if(isset($b['fingerprint'])&&$b['fingerprint']!==$snapshot['fingerprint'])throw new KE_Request_Error('Karta źródłowa zmieniła się. Otwórz ją ponownie przed zapisaniem kopii.',409);
    $snapshot=ke_personal_apply_payload($snapshot,$b);$name=$snapshot['card']['document']['name'];
    $id=wp_generate_uuid4();$now=current_time('mysql',true);ke_db_write('insert','personal_cards',['uuid'=>$id,'user_id'=>get_current_user_id(),'source_uuid'=>$b['sourceId'],'name'=>$name,'document'=>wp_json_encode($snapshot,JSON_UNESCAPED_UNICODE),'lock_version'=>1,'created_at'=>$now,'updated_at'=>$now]);
    return ke_personal_item(ke_personal_row($id));
}
function ke_personal_save($r){
    global $wpdb;$b=$r->get_json_params();ke_db_query('START TRANSACTION');
    try{
        $row=ke_personal_row($r['uuid'],true);ke_require_value(is_int($b['revision']??null),'Nieprawidłowa rewizja.');if((int)$row['lock_version']!==$b['revision'])throw new KE_Request_Error('Karta została zmieniona w innym oknie. Otwórz ją ponownie.',409);
        $snapshot=ke_personal_apply_payload(json_decode($row['document'],true),$b);$name=$snapshot['card']['document']['name'];
        ke_db_write('update','personal_cards',['name'=>$name,'document'=>wp_json_encode($snapshot,JSON_UNESCAPED_UNICODE),'lock_version'=>$b['revision']+1,'updated_at'=>current_time('mysql',true)],['id'=>$row['id'],'user_id'=>get_current_user_id()]);
        $result=ke_personal_item(ke_personal_row($r['uuid']));ke_db_query('COMMIT');return $result;
    }catch(Throwable $e){ke_db_query('ROLLBACK');throw $e;}
}
function ke_snapshot_has_asset($snapshot,$id){$card=$snapshot['card']??$snapshot;if(($card['document']['iconId']??null)===$id)return true;foreach($card['template']['template']['components']??[] as $c)if($c['kind']==='image'&&($c['imageId']??null)===$id)return true;return false;}
function ke_can_read_card_asset($r){
    if(ke_can_access())return true;global $wpdb;$id=ke_uuid($r['uuid']);
    // Check references directly; authorising an image must not validate every sheet.
    $public=$wpdb->get_var($wpdb->prepare('SELECT 1 FROM '.ke_table('sheet_cards').' c JOIN '.ke_table('sheet_card_versions').' v ON v.id=c.current_version_id AND v.card_id=c.id JOIN '.ke_table('templates')." t ON t.uuid=JSON_UNQUOTE(JSON_EXTRACT(v.document,'$.templateId')) AND t.kind='sheet_template' AND t.archived_at IS NULL JOIN ".ke_table('template_versions')." tv ON tv.id=t.current_version_id AND tv.template_id=t.id WHERE c.archived_at IS NULL AND JSON_EXTRACT(v.document,'$.public')=true AND (JSON_UNQUOTE(JSON_EXTRACT(v.document,'$.iconId'))=%s OR JSON_CONTAINS(JSON_EXTRACT(tv.document,'$.components'),JSON_OBJECT('kind','image','imageId',%s)) OR JSON_UNQUOTE(JSON_EXTRACT(tv.document,'$.backgroundId'))=%s OR JSON_CONTAINS(JSON_EXTRACT(tv.document,'$.layers'),JSON_OBJECT('imageId',%s))) LIMIT 1",$id,$id,$id,$id));
    if($public)return true;
    if(is_user_logged_in()&&get_option('ke_personal_cards_schema_version')==='1')foreach($wpdb->get_col($wpdb->prepare('SELECT document FROM '.ke_table('personal_cards').' WHERE user_id=%d',get_current_user_id())) as $json)if(ke_snapshot_has_asset(json_decode($json,true),$id))return true;
    return false;
}
add_action('rest_api_init',function(){
    foreach([['/public-cards/(?P<uuid>[a-f0-9-]{36})','GET',fn($r)=>ke_card_snapshot($r['uuid'])],['/public-cards','GET','ke_public_cards_list'],['/personal-cards','GET','ke_personal_list'],['/personal-cards','POST','ke_personal_create'],['/personal-cards/(?P<uuid>[a-f0-9-]{36})','GET',fn($r)=>ke_personal_item(ke_personal_row($r['uuid']))],['/personal-cards/(?P<uuid>[a-f0-9-]{36})','PUT','ke_personal_save']] as [$path,$method,$callback])register_rest_route('klanarchia-editor/v1',$path,['methods'=>$method,'permission_callback'=>str_starts_with($path,'/personal-cards')?'is_user_logged_in':'ke_can_use_cards','callback'=>fn($r)=>ke_api_run($callback,$r)]);
});
if(defined('WP_CLI')&&WP_CLI)WP_CLI::add_command('ke personal-cards-init',function(){try{ke_personal_cards_init();WP_CLI::success('Personal card storage ready.');}catch(Throwable $e){WP_CLI::error($e->getMessage());}});
