<?php
if (!defined('ABSPATH')) exit;

function ke_world_languages_migrate() {
    global $wpdb;
    if (get_option('ke_world_languages_schema_version') === '2') return;
    if (get_option('ke_world_languages_schema_version') === '1') {
        if ($wpdb->get_var('SHOW COLUMNS FROM '.ke_table('faction_languages')." LIKE 'is_native'"))
            ke_db_query('ALTER TABLE '.ke_table('faction_languages').' DROP COLUMN is_native');
        update_option('ke_world_languages_schema_version','2',false);
        return;
    }
    require_once ABSPATH.'wp-admin/includes/upgrade.php';
    $charset = $wpdb->get_charset_collate();
    $schemas = [
        'factions' => "code varchar(20) CHARACTER SET ascii COLLATE ascii_bin NOT NULL, name varchar(120) NOT NULL, PRIMARY KEY  (code)",
        'world_languages' => "id bigint unsigned NOT NULL AUTO_INCREMENT, name varchar(120) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL, kind varchar(16) NOT NULL, description text NOT NULL, active tinyint unsigned NOT NULL DEFAULT 1, lock_version bigint unsigned NOT NULL DEFAULT 1, created_at datetime NOT NULL, created_by bigint unsigned NOT NULL, updated_at datetime NOT NULL, updated_by bigint unsigned NOT NULL, PRIMARY KEY  (id), UNIQUE KEY name (name)",
        'faction_languages' => "faction_code varchar(20) CHARACTER SET ascii COLLATE ascii_bin NOT NULL, language_id bigint unsigned NOT NULL, PRIMARY KEY  (faction_code,language_id), KEY language_id (language_id)",
        'world_language_events' => "id bigint unsigned NOT NULL AUTO_INCREMENT, language_id bigint unsigned NOT NULL, revision bigint unsigned NOT NULL, document longtext NOT NULL, source longtext NULL, created_at datetime NOT NULL, created_by bigint unsigned NOT NULL, PRIMARY KEY  (id), UNIQUE KEY language_revision (language_id,revision)"
    ];
    foreach ($schemas as $table=>$columns) {
        dbDelta('CREATE TABLE '.ke_table($table)." ($columns) ENGINE=InnoDB $charset;");
        if ($wpdb->last_error) throw new RuntimeException('Language schema failed: '.$table);
    }
    foreach ([['faction_languages','faction_code','factions','code'],['faction_languages','language_id','world_languages','id'],['world_language_events','language_id','world_languages','id']] as [$table,$column,$target,$targetColumn]) {
        $constraint = 'ke_'.substr(md5(ke_table($table).$column),0,20);
        if (!$wpdb->get_var($wpdb->prepare('SELECT CONSTRAINT_NAME FROM information_schema.TABLE_CONSTRAINTS WHERE CONSTRAINT_SCHEMA=DATABASE() AND TABLE_NAME=%s AND CONSTRAINT_NAME=%s',ke_table($table),$constraint)))
            ke_db_query('ALTER TABLE '.ke_table($table).' ADD CONSTRAINT '.$constraint.' FOREIGN KEY ('.$column.') REFERENCES '.ke_table($target).'('.$targetColumn.') ON DELETE RESTRICT ON UPDATE RESTRICT');
    }
    ke_db_query('START TRANSACTION');
    foreach (['soldaci'=>'Soldaci','mechanisci'=>'Mechaniści','hanza'=>'Hanzyci','rytualisci'=>'Rytualiści'] as $code=>$name) {
        if (!$wpdb->get_var($wpdb->prepare('SELECT code FROM '.ke_table('factions').' WHERE code=%s',$code)))
            ke_db_write('insert','factions',['code'=>$code,'name'=>$name]);
    }
    ke_db_query('COMMIT');
    update_option('ke_world_languages_schema_version','2',false);
}

function ke_world_languages_ready() {
    if (get_option('ke_world_languages_schema_version') !== '2') throw new KE_Request_Error('Najpierw uruchom migrację języków.',503);
}
function ke_world_language_record($id) {
    global $wpdb;
    $row = $wpdb->get_row($wpdb->prepare('SELECT * FROM '.ke_table('world_languages').' WHERE id=%d',$id),ARRAY_A);
    if (!$row) throw new KE_Request_Error('Nie znaleziono języka.',404);
    $links = $wpdb->get_results($wpdb->prepare('SELECT faction_code AS faction FROM '.ke_table('faction_languages').' WHERE language_id=%d ORDER BY faction_code',$id),ARRAY_A);
    return ['id'=>(int)$row['id'],'name'=>$row['name'],'kind'=>$row['kind'],'description'=>$row['description'],'active'=>(bool)$row['active'],'revision'=>(int)$row['lock_version'],'factions'=>array_map(fn($link)=>['faction'=>$link['faction']],$links)];
}
function ke_world_languages_get($request) {
    global $wpdb; ke_world_languages_ready();
    ke_db_query('START TRANSACTION WITH CONSISTENT SNAPSHOT');
    $ids = $wpdb->get_col('SELECT id FROM '.ke_table('world_languages').' WHERE active=1 ORDER BY name');
    $items = array_map('ke_world_language_record',$ids);
    $factions = $wpdb->get_results('SELECT code,name FROM '.ke_table('factions').' ORDER BY name',ARRAY_A);
    ke_db_query('COMMIT');
    return ['items'=>$items,'factions'=>$factions];
}
function ke_world_language_validate($input) {
    ke_require_value(is_array($input),'Nieprawidłowe dane języka.');
    $name = ke_text($input['name']??null,120);
    ke_require_value(!preg_match('/[\\x00-\\x1f]/',$name),'Nieprawidłowa nazwa.');
    $kind = $input['kind']??null;
    ke_require_value(in_array($kind,['language','writing'],true),'Wybierz język lub pismo.');
    $description = $input['description']??'';
    ke_require_value(is_string($description)&&mb_strlen($description)<=2000,'Opis jest zbyt długi.');
    $links = $input['factions']??[];
    ke_require_value(is_array($links)&&array_is_list($links)&&count($links)<=100,'Nieprawidłowe powiązania.');
    $seen = [];
    foreach ($links as $link) {
        ke_require_value(is_array($link)&&is_string($link['faction']??null),'Nieprawidłowe powiązanie.');
        ke_require_value(!in_array($link['faction'],$seen,true),'Powtórzona frakcja.');
        $seen[] = $link['faction'];
    }
    return ['name'=>$name,'kind'=>$kind,'description'=>trim($description),'factions'=>$links];
}
function ke_world_language_save($input,$recordId=null,$revision=null,$source=null) {
    global $wpdb; ke_world_languages_ready();
    $value = ke_world_language_validate($input);
    ke_db_query('START TRANSACTION');
    $wpdb->get_var('SELECT id FROM '.ke_table('catalogue_state').' WHERE id=1 FOR UPDATE');
    $row = null;
    if ($recordId !== null) {
        ke_require_value(is_int($recordId)&&$recordId>0,'Nieprawidłowe ID języka.');
        $row = $wpdb->get_row($wpdb->prepare('SELECT * FROM '.ke_table('world_languages').' WHERE id=%d FOR UPDATE',$recordId),ARRAY_A);
        if (!$row) throw new KE_Request_Error('Nie znaleziono języka. Odśwież listę.',404);
        if (!$row['active'] || !is_int($revision) || (int)$row['lock_version'] !== $revision) throw new KE_Request_Error('Język został zmieniony. Odśwież listę.',409);
    }
    $duplicate = $wpdb->get_var($wpdb->prepare('SELECT id FROM '.ke_table('world_languages').' WHERE name=%s',$value['name']));
    if ($duplicate && (!$row || (int)$duplicate !== (int)$row['id'])) throw new KE_Request_Error('Taka nazwa już istnieje (również w archiwum).',409);
    foreach ($value['factions'] as $link)
        if (!$wpdb->get_var($wpdb->prepare('SELECT code FROM '.ke_table('factions').' WHERE code=%s',$link['faction']))) throw new KE_Request_Error('Nieznana frakcja.',400);
    $now = current_time('mysql',true); $actor = get_current_user_id();
    $values = ['name'=>$value['name'],'kind'=>$value['kind'],'description'=>$value['description'],'updated_at'=>$now,'updated_by'=>$actor];
    if ($row) {
        $id=(int)$row['id']; $values['lock_version']=(int)$row['lock_version']+1;
        ke_db_write('update','world_languages',$values,['id'=>$id]);
    } else {
        ke_db_write('insert','world_languages',$values+['lock_version'=>1,'active'=>1,'created_at'=>$now,'created_by'=>$actor]);
        $id=(int)$wpdb->insert_id;
    }
    ke_db_write('delete','faction_languages',['language_id'=>$id]);
    foreach ($value['factions'] as $link)
        ke_db_write('insert','faction_languages',['language_id'=>$id,'faction_code'=>$link['faction']]);
    $result = ke_world_language_record($id);
    ke_db_write('insert','world_language_events',['language_id'=>$id,'revision'=>$result['revision'],'document'=>wp_json_encode($result,JSON_UNESCAPED_UNICODE),'source'=>$source===null?null:wp_json_encode($source,JSON_UNESCAPED_UNICODE),'created_at'=>$now,'created_by'=>$actor]);
    ke_db_query('COMMIT'); return $result;
}
function ke_world_languages_post($request) { return ke_world_language_save($request->get_json_params()); }
function ke_world_languages_put($request) {
    $input = $request->get_json_params();
    ke_require_value(is_array($input)&&is_int($input['id']??null)&&is_int($input['revision']??null),'Brak ID lub rewizji.');
    return ke_world_language_save($input,$input['id'],$input['revision']);
}
function ke_world_languages_delete($request) {
    global $wpdb; ke_world_languages_ready();
    $input=$request->get_json_params();
    $id=$input['id']??null; ke_require_value(is_int($id)&&$id>0,'Nieprawidłowe ID języka.'); $revision=$input['revision']??null;
    ke_require_value(is_int($revision),'Brak rewizji.');
    ke_db_query('START TRANSACTION');
    $wpdb->get_var('SELECT id FROM '.ke_table('catalogue_state').' WHERE id=1 FOR UPDATE');
    $row=$wpdb->get_row($wpdb->prepare('SELECT * FROM '.ke_table('world_languages').' WHERE id=%d FOR UPDATE',$id),ARRAY_A);
    if (!$row) throw new KE_Request_Error('Nie znaleziono języka.',404);
    if (!$row['active'] || (int)$row['lock_version']!==$revision) throw new KE_Request_Error('Język został zmieniony. Odśwież listę.',409);
    $now=current_time('mysql',true); $actor=get_current_user_id(); $id=(int)$row['id'];
    ke_db_write('update','world_languages',['active'=>0,'lock_version'=>$revision+1,'updated_at'=>$now,'updated_by'=>$actor],['id'=>$id]);
    $result=ke_world_language_record($id);
    ke_db_write('insert','world_language_events',['language_id'=>$id,'revision'=>$result['revision'],'document'=>wp_json_encode($result,JSON_UNESCAPED_UNICODE),'created_at'=>$now,'created_by'=>$actor]);
    ke_db_query('COMMIT'); return $result;
}
add_action('rest_api_init',function(){
    foreach (['GET'=>'ke_world_languages_get','POST'=>'ke_world_languages_post','PUT'=>'ke_world_languages_put','DELETE'=>'ke_world_languages_delete'] as $method=>$callback)
        register_rest_route('klanarchia-editor/v1','/world-languages',['methods'=>$method,'permission_callback'=>'ke_can_access','callback'=>function($request)use($callback){return ke_api_run($callback,$request);}]);
});
if (defined('WP_CLI')&&WP_CLI) WP_CLI::add_command('ke world-languages-init',function(){
    if (!ke_can_manage_templates()) WP_CLI::error('Administrator required');
    try { ke_world_languages_migrate(); WP_CLI::success('World languages and faction relations ready.'); }
    catch (Throwable $error) { global $wpdb; $wpdb->query('ROLLBACK'); WP_CLI::error($error->getMessage()); }
});
