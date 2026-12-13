<?php
if(!defined('ABSPATH'))exit;

function ke_sheet_require_dark_gift($code,$client=false){
    global $wpdb;ke_talent_code($code);
    $row=$wpdb->get_row($wpdb->prepare('SELECT v.document,v.status FROM '.ke_table('talents').' t JOIN '.ke_table('talent_versions').' v ON v.id=t.current_version_id AND v.talent_id=t.id WHERE t.code=%s AND t.archived_at IS NULL',$code),ARRAY_A);
    $settings=$row?json_decode($row['document'],true):[];
    ke_require_value($row&&!empty($settings['flags']['gift'])&&empty($settings['flags']['exclusive'])&&$row['status']!=='delete'&&(!$client||$row['status']==='approved'),'W tym miejscu można wstawić tylko dostępny Dar Ciemności.');
}
function ke_sheet_dark_gifts($r){
    global $wpdb;$client=!ke_can_access();$language=ke_api_language($r);
    if(isset($r['code'])){
        ke_sheet_require_dark_gift($r['code'],$client);$record=ke_talent_record($r['code'],$language);
        if(!$record['hasTranslation']&&$language!=='pl')$record=ke_talent_record($r['code'],'pl');
        unset($record['settings']['editorialNotes'],$record['settings']['developerComment']);
        return ['id'=>$record['id'],'content'=>$record['content'],'settings'=>$record['settings'],'template'=>$record['template'],'versionCode'=>$record['versionCode']];
    }
    $rows=$wpdb->get_results($wpdb->prepare('SELECT t.code AS id,COALESCE(x.name,pl.name,t.code) AS title FROM '.ke_table('talents').' t JOIN '.ke_table('talent_versions').' v ON v.id=t.current_version_id AND v.talent_id=t.id LEFT JOIN '.ke_table('talent_texts').' x ON x.talent_version_id=v.id AND x.language=%s LEFT JOIN '.ke_table('talent_texts')." pl ON pl.talent_version_id=v.id AND pl.language='pl' WHERE t.archived_at IS NULL AND JSON_EXTRACT(v.document,'$.flags.gift')=true AND COALESCE(JSON_UNQUOTE(JSON_EXTRACT(v.document,'$.flags.exclusive')),'false')<>'true' AND ".($client?"v.status='approved'":"v.status<>'delete'").' ORDER BY title,t.code',$language),ARRAY_A);
    if($wpdb->last_error)throw new RuntimeException('Dark gift listing failed');return ['items'=>$rows];
}
function ke_sheet_cards_init(){
    global $wpdb;require_once ABSPATH.'wp-admin/includes/upgrade.php';$charset=$wpdb->get_charset_collate();
    $schemas=[
        'sheet_cards'=>"id bigint unsigned NOT NULL AUTO_INCREMENT, uuid char(36) NOT NULL, template_id bigint unsigned NOT NULL, name varchar(120) NOT NULL, current_version_id bigint unsigned NULL, lock_version bigint unsigned NOT NULL DEFAULT 0, archived_at datetime NULL, created_at datetime NOT NULL, updated_at datetime NOT NULL, created_by bigint unsigned NOT NULL, updated_by bigint unsigned NOT NULL, PRIMARY KEY  (id), UNIQUE KEY uuid (uuid), KEY template_id (template_id)",
        'sheet_card_versions'=>"id bigint unsigned NOT NULL AUTO_INCREMENT, card_id bigint unsigned NOT NULL, version_no bigint unsigned NOT NULL, document longtext NOT NULL, created_at datetime NOT NULL, created_by bigint unsigned NOT NULL, PRIMARY KEY  (id), UNIQUE KEY card_version (card_id,version_no)"
    ];
    foreach($schemas as $name=>$body){dbDelta('CREATE TABLE '.ke_table($name)." (\n".str_replace(', ',",\n",$body)."\n) ENGINE=InnoDB $charset;");if($wpdb->last_error)throw new RuntimeException('Card schema failed');}
    foreach([['sheet_cards','template_id','templates'],['sheet_card_versions','card_id','sheet_cards']] as [$from,$column,$to]){
        $constraint='ke_'.substr(md5(ke_table($from).$column),0,20);
        if(!$wpdb->get_var($wpdb->prepare('SELECT CONSTRAINT_NAME FROM information_schema.TABLE_CONSTRAINTS WHERE CONSTRAINT_SCHEMA=DATABASE() AND TABLE_NAME=%s AND CONSTRAINT_NAME=%s',ke_table($from),$constraint)))ke_db_query('ALTER TABLE '.ke_table($from).' ADD CONSTRAINT '.$constraint.' FOREIGN KEY ('.$column.') REFERENCES '.ke_table($to).'(id) ON DELETE RESTRICT');
    }
    update_option('ke_sheet_cards_schema_version','1',false);
}
function ke_sheet_cards_ready(){if(get_option('ke_sheet_cards_schema_version')!=='1')throw new KE_Request_Error('Uruchom inicjalizację kart postaci.',503);}
function ke_sheet_card_display_name($d,$template){
 if(($d['type']??null)!=='archetype')return $d['name'];$layers=array_column(array_filter($template['layers'],fn($l)=>$l['visible']),'id');$values=(array)($d['values']??[]);
 foreach($template['components'] as $c){if($c['kind']!=='cardName'||!$c['visible']||!in_array($c['layerId'],$layers,true)||isset($c['variantId'])&&$c['variantId']!==($d['variantId']??null))continue;$form=($values[$c['fieldId']]??null)==='feminine'?'feminine':'masculine';$name=$c['nameForms'][$form]??'';if($name!=='')return $name===mb_strtoupper($name,'UTF-8')?mb_substr($name,0,1,'UTF-8').mb_strtolower(mb_substr($name,1,null,'UTF-8'),'UTF-8'):$name;}
 return $d['name'];
}
function ke_sheet_card_options(){
    global $wpdb;
    $archetypes=$wpdb->get_results('SELECT c.uuid AS id,x.name FROM '.ke_table('talent_categories').' c JOIN '.ke_table('talent_category_texts')." x ON x.category_id=c.id AND x.language='pl' JOIN ".ke_table('talent_category_texts')." p ON p.category_id=c.parent_id AND p.language='pl' AND p.name='Talenty archetypów' WHERE c.archived_at IS NULL ORDER BY c.sort_order,c.id",ARRAY_A);
    foreach($archetypes as &$a)$a['traitDefaults']=(object)ke_archetype_trait_defaults($a['id'])['values'];unset($a);
    return ['factions'=>$wpdb->get_results('SELECT code,name FROM '.ke_table('factions').' ORDER BY name',ARRAY_A),'archetypes'=>$archetypes];
}
function ke_sheet_empty_talent_code($kind='talent'){
 global $wpdb;
 $templates=['talent'=>'e8cf7dd1-0a5d-47aa-9898-fca1dce5b89d','darkGift'=>'12441ea0-1a32-4258-816d-b181c5c8ba6d'];
 $codes=get_option('ke_empty_talent_codes',[]);$code=$codes[$kind]??null;
 if(!isset($templates[$kind])||!is_string($code)||!preg_match('/^'.KE_TALENT_CODE_PATTERN.'$/D',$code))return null;
 // Only the registered empty record of the matching kind and template is a fallback.
 return $wpdb->get_var($wpdb->prepare('SELECT t.code FROM '.ke_table('talents').' t JOIN '.ke_table('talent_categories').' c ON c.id=t.category_id JOIN '.ke_table('talent_versions').' v ON v.id=t.current_version_id JOIN '.ke_table('templates').' tpl ON tpl.id=v.template_id JOIN '.ke_table('talent_texts')." x ON x.talent_version_id=v.id AND x.language='pl' WHERE t.code=%s AND t.archived_at IS NULL AND c.archived_at IS NULL AND v.status<>'delete' AND tpl.uuid=%s AND COALESCE(JSON_UNQUOTE(JSON_EXTRACT(v.document,'$.flags.gift')),'false')=%s AND TRIM(x.name)='' AND TRIM(x.flavor_description)='' AND TRIM(x.description)='' AND TRIM(x.restriction_text)=''",$code,$templates[$kind],$kind==='darkGift'?'true':'false'));
}
function ke_sheet_archetype_talents($r){global $wpdb;$id=ke_uuid($r['id']);ke_require_value(in_array($id,array_column(ke_sheet_card_options()['archetypes'],'id'),true),'Nieznany archetyp.');$codes=$wpdb->get_col($wpdb->prepare('SELECT t.code FROM '.ke_table('talents').' t JOIN '.ke_table('talent_categories').' c ON c.id=t.category_id WHERE c.uuid=%s AND c.archived_at IS NULL AND t.archived_at IS NULL ORDER BY t.sort_order,t.id',$id));return ['codes'=>$codes,'emptyCode'=>ke_sheet_empty_talent_code()];}
function ke_sheet_faction_talents($r){
    global $wpdb;$names=['soldaci'=>'Soldaci','mechanisci'=>'Mechaniści','hanza'=>'Hanzyci','rytualisci'=>'Rytualiści'];$faction=$r['faction'];ke_require_value(isset($names[$faction]),'Nieznana frakcja.');
    $codes=$wpdb->get_col($wpdb->prepare('SELECT t.code FROM '.ke_table('talents').' t JOIN '.ke_table('talent_categories').' c ON c.id=t.category_id JOIN '.ke_table('talent_category_texts')." x ON x.category_id=c.id AND x.language='pl' WHERE t.archived_at IS NULL AND c.archived_at IS NULL AND x.name=%s ORDER BY t.sort_order,t.id",$names[$faction]));
    return ['codes'=>$codes,'emptyCode'=>ke_sheet_empty_talent_code()];
}
function ke_validate_sheet_card($d,$template){
    global $wpdb;ke_require_value(is_array($d)&&($d['schemaVersion']??null)===1&&($d['kind']??null)==='sheet-card','Nieprawidłowa karta.');
    $name=$d['name']??null;$description=$d['description']??'';
    ke_require_value(is_string($name)&&trim($name)!==''&&mb_strlen($name)<=120,'Podaj nazwę karty (do 120 znaków).');
    ke_require_value(is_string($description)&&mb_strlen($description)<=4000,'Opis może mieć do 4000 znaków.');
    $folder=$d['folderId']??'klanarchia';ke_require_value(is_string($folder),'Wybierz katalog karty.');ke_card_folder($folder);
    $public=$d['public']??false;ke_require_value(is_bool($public),'Nieprawidłowa widoczność karty.');
    $variant=$d['variantId']??null;ke_require_value($variant===null||(is_string($variant)&&in_array($variant,array_column($template['template']['variants']??[],'id'),true)),'Nieznany wariant karty.');
    $type=$d['type']??null;if($type==='character')$type='klanarchia';ke_require_value(in_array($type,['faction','archetype','klanarchia'],true),'Wybierz rodzaj karty.');
    $language=$d['language']??'pl';ke_require_value(in_array($language,['pl','en'],true),'Nieprawidłowy język.');
    $faction=$d['faction']??null;$archetype=$d['archetypeId']??null;
    if($type==='archetype'&&$archetype===null){$match=ke_matching_variant_archetype($template,$variant);if($match)$archetype=$match['id'];}
    if($faction!==null)ke_require_value(is_string($faction)&&(bool)$wpdb->get_var($wpdb->prepare('SELECT code FROM '.ke_table('factions').' WHERE code=%s',$faction)),'Nieznana frakcja.');
    if($archetype!==null){ke_uuid($archetype);$options=ke_sheet_card_options();ke_require_value(in_array($archetype,array_column($options['archetypes'],'id'),true),'Nieznany archetyp.');}
    ke_require_value($type==='faction'?$archetype===null:($type==='archetype'?$faction===null:$faction===null&&$archetype===null),'Nieprawidłowy zakres karty.');
    $icon=$d['iconId']??null;if($icon!==null)ke_sheet_asset_row($icon);
    $fontSizes=null;if(array_key_exists('textFontSizes',$d)){$raw=$d['textFontSizes'];ke_require_value(is_array($raw)&&count($raw)<=500,'Nieprawidłowe rozmiary czcionek.');$allowed=[];foreach($template['template']['components'] as $c)if((ke_sheet_text_kind($c['kind'])&&$c['kind']!=='cardName')||$c['kind']==='languages')$allowed[$c['id']]=true;$fontSizes=[];foreach($raw as $component=>$size){ke_require_value(isset($allowed[$component]),'Rozmiar czcionki dotyczy nieznanego pola.');$fontSizes[$component]=ke_number($size,4,72);}}
    $values=$d['values']??[];ke_require_value(is_array($values)&&count($values)<=2000,'Nieprawidłowe wartości pól.');
    foreach($values as $key=>$value){ke_sheet_key($key);ke_require_value(is_bool($value)||(is_string($value)&&mb_strlen($value)<=4000),'Nieprawidłowa wartość pola.');}
    foreach($template['template']['components'] as $c){
        if($c['kind']==='cardName'&&array_key_exists($c['fieldId'],$values))ke_require_value(in_array($values[$c['fieldId']],['masculine','feminine'],true),'Wybierz formę nazwy karty.');
        if($c['kind']==='trait'){$field=$c['fieldId'];if(array_key_exists($field,$values))ke_require_value(is_string($values[$field])&&preg_match('/^[1-9]?$/D',$values[$field]),'Cecha musi być cyfrą od 1 do 9.');}
        if(ke_sheet_text_kind($c['kind'])&&array_key_exists($c['fieldId'],$values))ke_require_value(is_string($values[$c['fieldId']]),'Nieprawidłowa wartość pola tekstowego.');
        if(ke_sheet_number_max($c['kind'])===10){$field=$c['fieldId'];if(array_key_exists($field,$values))ke_require_value(is_string($values[$field])&&preg_match('/^(?:[0-9]|10)?$/D',$values[$field]),$c['name'].': podaj liczbę całkowitą od 0 do 10.');}
        if(in_array($c['kind'],['resources','advantageTokens'],true)){$field=$c['fieldId'];if($c['kind']==='advantageTokens'&&!array_key_exists($field,$values))$values[$field]='0';if(array_key_exists($field,$values))ke_require_value(is_string($values[$field])&&preg_match($c['kind']==='advantageTokens'?'/^[0-3]$/D':'/^[0-9]?$/D',$values[$field]),$c['kind']==='advantageTokens'?'Żetony przewagi: podaj cyfrę od 0 do 3.':'Zasoby muszą być pojedynczą cyfrą od 0 do 9.');}
        if(ke_sheet_checkbox_count($c['kind']))foreach($c['fieldIds'] as $field)if(array_key_exists($field,$values))ke_require_value(is_bool($values[$field]),'Nieprawidłowa wartość checkboxa.');
    }
    $auto=$d['autoFill']??['aspects'=>true,'talents'=>true];ke_require_value(is_array($auto)&&is_bool($auto['aspects']??null)&&is_bool($auto['talents']??null),'Nieprawidłowe opcje uzupełniania.');
    $auto['traits']=$auto['traits']??true;ke_require_value(is_bool($auto['traits']),'Nieprawidłowa opcja uzupełniania cech.');
    $auto['languages']=$auto['languages']??true;ke_require_value(is_bool($auto['languages']),'Nieprawidłowa opcja uzupełniania języków.');
    $talents=$d['talents']??[];ke_require_value(is_array($talents)&&count($talents)<=500,'Nieprawidłowe talenty.');$slots=[];
    foreach($template['template']['components'] as $c)if(in_array($c['kind'],['talent','darkGift'],true))$slots[$c['id']]=$c['kind'];
    foreach($talents as $slot=>$code){ke_require_value(isset($slots[$slot])&&is_string($code),'Nieprawidłowe pole talentu.');ke_talent_code($code);if($slots[$slot]==='darkGift')ke_sheet_require_dark_gift($code);ke_require_value((bool)$wpdb->get_var($wpdb->prepare('SELECT id FROM '.ke_table('talents').' WHERE code=%s AND archived_at IS NULL',$code)),'Nieznany talent.');}
    $flows=[];foreach(['aspects','languages'] as $flowKind){
    $aspects=$d[$flowKind]??[];ke_require_value(is_array($aspects)&&count($aspects)<=500,'Nieprawidłowe obszary listy.');$areas=[];
    foreach($template['template']['components'] as $c)if($c['kind']===$flowKind)$areas[$c['id']]=$c;
    $clean=[];
    foreach($aspects as $area=>$items){
        ke_require_value(isset($areas[$area])&&is_array($items)&&array_is_list($items)&&count($items)<=200,'Nieprawidłowa lista pozycji.');$clean[$area]=[];$ids=[];
        foreach($items as $item){
            ke_require_value(is_array($item),'Nieprawidłowa pozycja.');$record=$item['recordId']??null;$text=$item['text']??null;
            ke_require_value(is_int($record)&&$record>0&&!isset($ids[$record]),'Nieprawidłowy lub powtórzony rekord.');$ids[$record]=true;
            $source=$wpdb->get_row($wpdb->prepare('SELECT '.($flowKind==='languages'?'id,name,description':'id').' FROM '.ke_table($flowKind==='languages'?'world_languages':'faction_aspects').' WHERE id=%d AND active=1',$record),ARRAY_A);
            ke_require_value((bool)$source,'Pozycja nie istnieje w bazie.');
            ke_require_value(is_string($text)&&trim($text)!==''&&mb_strlen($text)<=2000,'Podaj nazwę pozycji.');
            $field=$areas[$area]['fieldId'].'_'.$record;ke_require_value(($item['fieldId']??null)===$field,'Nieprawidłowe ID pozycji.');
            $clean[$area][]=$flowKind==='languages'?['fieldId'=>$field,'recordId'=>$record,'text'=>$source['name'],'description'=>$source['description']]:['fieldId'=>$field,'recordId'=>$record,'text'=>trim($text)];
        }
    }
    $flows[$flowKind]=(object)$clean;}
    return ['schemaVersion'=>1,'kind'=>'sheet-card','public'=>$public,'folderId'=>$folder,'variantId'=>$variant,'name'=>trim($name),'description'=>trim($description),'templateId'=>$template['id'],'type'=>$type,'faction'=>$faction,'archetypeId'=>$archetype,'language'=>$language,'iconId'=>$icon,'values'=>(object)$values,'aspects'=>$flows['aspects'],'languages'=>$flows['languages'],'autoFill'=>$auto,'talents'=>(object)$talents]+($fontSizes!==null?['textFontSizes'=>(object)$fontSizes]:[]);
}
function ke_sheet_card_item($row){
    $d=json_decode($row['document'],true);if(($d['type']??null)==='character')$d['type']='klanarchia';$template=ke_sheet_read($d['templateId']);$d['variantId']=in_array($d['variantId']??null,array_column($template['template']['variants']??[],'id'),true)?$d['variantId']:null;$d['public']=$d['public']??false;$d['folderId']=$d['folderId']??'klanarchia';$d['autoFill']=$d['autoFill']??['aspects'=>true,'talents'=>true];$d['talents']=(object)($d['talents']??[]);$d['values']=(object)($d['values']??[]);$d['aspects']=(object)($d['aspects']??[]);$d['languages']=(object)($d['languages']??[]);
    global $wpdb;foreach($d['languages'] as $area=>$items){foreach($items as &$entry){if(!isset($entry['description'])){$source=$wpdb->get_row($wpdb->prepare('SELECT name,description FROM '.ke_table('world_languages').' WHERE id=%d',$entry['recordId']),ARRAY_A);if($source){$entry['text']=$source['name'];$entry['description']=$source['description'];}}}unset($entry);$d['languages']->$area=$items;}
    return ['id'=>$row['uuid'],'revision'=>(int)$row['lock_version'],'document'=>$d,'template'=>$template,'icon'=>empty($d['iconId'])?null:ke_sheet_asset_info(ke_sheet_asset_row($d['iconId'])),'updatedAt'=>$row['updated_at'].'Z'];
}
function ke_sheet_card_read($id){
    global $wpdb;ke_sheet_cards_ready();ke_uuid($id);
    $row=$wpdb->get_row($wpdb->prepare('SELECT c.*,v.document FROM '.ke_table('sheet_cards').' c JOIN '.ke_table('sheet_card_versions').' v ON v.id=c.current_version_id AND v.card_id=c.id WHERE c.uuid=%s AND c.archived_at IS NULL',$id),ARRAY_A);
    if(!$row)throw new KE_Request_Error('Nie znaleziono karty.',404);return ke_sheet_card_item($row);
}
function ke_sheet_cards_list($r){
    global $wpdb;ke_sheet_cards_ready();$page=max(1,(int)$r->get_param('page'));
    $rows=$wpdb->get_results($wpdb->prepare('SELECT c.*,v.document FROM '.ke_table('sheet_cards').' c JOIN '.ke_table('sheet_card_versions').' v ON v.id=c.current_version_id AND v.card_id=c.id WHERE c.archived_at IS NULL ORDER BY c.updated_at DESC,c.id DESC LIMIT 51 OFFSET %d',($page-1)*50),ARRAY_A);
    return ['items'=>array_map('ke_sheet_card_item',array_slice($rows,0,50)),'hasMore'=>count($rows)>50];
}
function ke_sheet_card_save($id,$d,$revision){
    global $wpdb;ke_sheet_cards_ready();ke_uuid($id);ke_require_value(is_int($revision)&&$revision>=0,'Nieprawidłowa rewizja.');
    ke_db_query('START TRANSACTION');$wpdb->get_var('SELECT id FROM '.ke_table('catalogue_state').' WHERE id=1 FOR UPDATE');
    $row=$wpdb->get_row($wpdb->prepare('SELECT * FROM '.ke_table('sheet_cards').' WHERE uuid=%s FOR UPDATE',$id),ARRAY_A);
    if(($row?(int)$row['lock_version']:0)!==$revision||($row&&$row['archived_at']))throw new KE_Request_Error('Karta została zmieniona w innym oknie. Wczytaj ją ponownie.',409);
    if($row&&is_array($d)&&!array_key_exists('textFontSizes',$d)){$previous=json_decode($wpdb->get_var($wpdb->prepare('SELECT document FROM '.ke_table('sheet_card_versions').' WHERE id=%d',$row['current_version_id'])),true);if(isset($previous['textFontSizes']))$d['textFontSizes']=$previous['textFontSizes'];}
    ke_require_value(is_array($d),'Nieprawidłowa karta.');$template=ke_sheet_read($d['templateId']??'');$document=ke_validate_sheet_card($d,$template);
    $templateId=(int)$wpdb->get_var($wpdb->prepare('SELECT id FROM '.ke_table('templates').' WHERE uuid=%s',$template['id']));$now=current_time('mysql',true);$actor=get_current_user_id();$next=$revision+1;
    if(!$row){ke_db_write('insert','sheet_cards',['uuid'=>$id,'template_id'=>$templateId,'name'=>$document['name'],'lock_version'=>0,'created_at'=>$now,'updated_at'=>$now,'created_by'=>$actor,'updated_by'=>$actor]);$cardId=(int)$wpdb->insert_id;}else $cardId=(int)$row['id'];
    ke_db_write('insert','sheet_card_versions',['card_id'=>$cardId,'version_no'=>$next,'document'=>wp_json_encode($document,JSON_UNESCAPED_UNICODE),'created_at'=>$now,'created_by'=>$actor]);$version=(int)$wpdb->insert_id;
    ke_db_write('update','sheet_cards',['template_id'=>$templateId,'name'=>$document['name'],'current_version_id'=>$version,'lock_version'=>$next,'updated_at'=>$now,'updated_by'=>$actor],['id'=>$cardId]);
    $result=ke_sheet_card_read($id);ke_db_query('COMMIT');return $result;
}
add_action('rest_api_init',function(){
    foreach(['/card-dark-gifts','/card-dark-gifts/(?P<code>'.KE_TALENT_CODE_PATTERN.')'] as $path)register_rest_route('klanarchia-editor/v1',$path,['methods'=>'GET','permission_callback'=>fn()=>ke_can_access()||ke_can_use_cards(),'callback'=>fn($r)=>ke_api_run('ke_sheet_dark_gifts',$r)]);

    register_rest_route('klanarchia-editor/v1','/sheet-archetype-talents/(?P<id>[a-f0-9-]{36})',['methods'=>'GET','permission_callback'=>'ke_can_access','callback'=>fn($r)=>ke_api_run('ke_sheet_archetype_talents',$r)]);
    register_rest_route('klanarchia-editor/v1','/sheet-faction-talents/(?P<faction>[a-z]+)',['methods'=>'GET','permission_callback'=>'ke_can_access','callback'=>fn($r)=>ke_api_run('ke_sheet_faction_talents',$r)]);
    register_rest_route('klanarchia-editor/v1','/sheet-card-options',['methods'=>'GET','permission_callback'=>'ke_can_access','callback'=>fn($r)=>ke_api_run('ke_sheet_card_options',$r)]);
    foreach([['/sheet-cards','GET'],['/sheet-cards/(?P<uuid>[a-f0-9-]{36})','GET'],['/sheet-cards/(?P<uuid>[a-f0-9-]{36})','PUT']] as [$path,$method])register_rest_route('klanarchia-editor/v1',$path,['methods'=>$method,'permission_callback'=>'ke_can_access','callback'=>fn($r)=>ke_api_run(function($r)use($method){if($method==='PUT'){$b=$r->get_json_params();return ke_sheet_card_save($r['uuid'],$b['document']??null,$b['revision']??null);}return isset($r['uuid'])?ke_sheet_card_read($r['uuid']):ke_sheet_cards_list($r);},$r)]);
});
if(defined('WP_CLI')&&WP_CLI)WP_CLI::add_command('ke sheet-cards-init',function(){try{ke_sheet_cards_init();WP_CLI::success('Sheet card storage ready.');}catch(Throwable $e){WP_CLI::error($e->getMessage());}});
