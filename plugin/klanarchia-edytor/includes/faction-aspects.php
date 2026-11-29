<?php
if (!defined('ABSPATH')) exit;
function ke_faction_aspects_migrate() {
    global $wpdb;
    if(get_option('ke_faction_aspects_schema_version')==='2')return;
    if(get_option('ke_faction_aspects_schema_version')!=='1'){
        require_once ABSPATH.'wp-admin/includes/upgrade.php';$charset=$wpdb->get_charset_collate();
        dbDelta('CREATE TABLE '.ke_table('faction_aspects')." (
            id bigint unsigned NOT NULL AUTO_INCREMENT,
            faction varchar(20) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
            language varchar(2) NOT NULL,
            name varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
            sort_order int unsigned NOT NULL,
            active tinyint unsigned NOT NULL DEFAULT 1,
            PRIMARY KEY  (id),
            UNIQUE KEY faction_language_name (faction,language,name),
            KEY faction_order (faction,language,active,sort_order,id)
        ) ENGINE=InnoDB $charset;");
        if($wpdb->last_error)throw new RuntimeException('Aspect schema failed');
        dbDelta('CREATE TABLE '.ke_table('faction_aspect_events')." (
            id bigint unsigned NOT NULL AUTO_INCREMENT,
            faction varchar(20) NOT NULL,
            language varchar(2) NOT NULL,
            document longtext NOT NULL,
            source longtext NULL,
            created_at datetime NOT NULL,
            created_by bigint unsigned NOT NULL,
            PRIMARY KEY  (id),
            KEY faction_language (faction,language,id)
        ) ENGINE=InnoDB $charset;");
        if($wpdb->last_error)throw new RuntimeException('Aspect history schema failed');
    }
    if(get_option('ke_world_languages_schema_version')!=='2')throw new RuntimeException('Initialize factions first.');
    $table=ke_table('faction_aspects');
    if(!$wpdb->get_var("SHOW COLUMNS FROM $table LIKE 'id'"))
        ke_db_query("ALTER TABLE $table DROP PRIMARY KEY, ADD id bigint unsigned NOT NULL AUTO_INCREMENT PRIMARY KEY FIRST, ADD active tinyint unsigned NOT NULL DEFAULT 1, ADD UNIQUE KEY faction_language_name (faction,language,name), ADD KEY faction_order (faction,language,active,sort_order,id)");
    ke_db_query("ALTER TABLE $table MODIFY faction varchar(20) CHARACTER SET ascii COLLATE ascii_bin NOT NULL");
    $constraint='ke_'.substr(md5($table.'faction'),0,20);
    if(!$wpdb->get_var($wpdb->prepare('SELECT CONSTRAINT_NAME FROM information_schema.TABLE_CONSTRAINTS WHERE CONSTRAINT_SCHEMA=DATABASE() AND TABLE_NAME=%s AND CONSTRAINT_NAME=%s',$table,$constraint)))
        ke_db_query("ALTER TABLE $table ADD CONSTRAINT $constraint FOREIGN KEY (faction) REFERENCES ".ke_table('factions').'(code) ON DELETE RESTRICT ON UPDATE RESTRICT');
    update_option('ke_faction_aspects_schema_version','2',false);
}
function ke_faction_aspects_scope($request) {
    if(get_option('ke_faction_aspects_schema_version')!=='2')throw new KE_Request_Error('Najpierw uruchom migrację aspektów.',503);
    $faction=$request['faction'];
    ke_require_value(in_array($faction,['soldaci','mechanisci','hanza','rytualisci'],true),'Nieznana frakcja.');
    return [$faction,ke_api_language($request)];
}
function ke_faction_aspects_read($faction,$language) {
    global $wpdb;
    $rows=$wpdb->get_results($wpdb->prepare('SELECT id,name,sort_order FROM '.ke_table('faction_aspects').' WHERE faction=%s AND language=%s AND active=1 ORDER BY sort_order,id',$faction,$language),ARRAY_A);
    $revision=(int)$wpdb->get_var($wpdb->prepare('SELECT COALESCE(MAX(id),0) FROM '.ke_table('faction_aspect_events').' WHERE faction=%s AND language=%s',$faction,$language));
    return ['items'=>array_map(fn($row)=>['id'=>(int)$row['id'],'name'=>$row['name'],'order'=>(int)$row['sort_order']],$rows),'revision'=>$revision];
}
function ke_faction_aspects_get($request) {
    [$faction,$language]=ke_faction_aspects_scope($request);
    ke_db_query('START TRANSACTION WITH CONSISTENT SNAPSHOT');
    $result=ke_faction_aspects_read($faction,$language);ke_db_query('COMMIT');return $result;
}
function ke_faction_aspects_save($faction,$language,$items,$revision,$source=null) {
    global $wpdb;
    ke_require_value(in_array($faction,['soldaci','mechanisci','hanza','rytualisci'],true)&&in_array($language,['pl','en'],true),'Nieprawidłowy zakres.');
    ke_require_value(is_int($revision)&&$revision>=0,'Nieprawidłowa rewizja.');
    ke_require_value(is_array($items)&&array_is_list($items)&&count($items)<=200,'Nieprawidłowa lista aspektów.');
    $names=[];$ids=[];$values=[];
    foreach($items as $index=>$item){
        ke_require_value(is_array($item),'Odśwież aplikację: aspekty wymagają stałych ID.');
        $id=$item['id']??null;
        ke_require_value($id===null||(is_int($id)&&$id>0&&!isset($ids[$id])),'Nieprawidłowe lub powtórzone ID aspektu.');
        $name=ke_text($item['name']??null,200);
        ke_require_value(!in_array($name,$names,true),'Powtórzona nazwa aspektu.');
        if($id!==null)$ids[$id]=true;
        $names[]=$name;$values[]=['id'=>$id,'name'=>$name,'order'=>$index+1];
    }
    ke_db_query('START TRANSACTION');
    $wpdb->get_var('SELECT id FROM '.ke_table('catalogue_state').' WHERE id=1 FOR UPDATE');
    $current=ke_faction_aspects_read($faction,$language);
    if($current['revision']!==$revision)throw new KE_Request_Error('Lista została zmieniona. Odśwież ją przed zapisem.',409);
    $existing=array_column($current['items'],null,'id');
    foreach($values as $item)if($item['id']!==null)ke_require_value(isset($existing[$item['id']]),'Aspekt nie należy do tej frakcji/języka lub jest wycofany.');
    // Names remain unique within a scope, including archived records.
    $rows=$wpdb->get_results($wpdb->prepare('SELECT id,name FROM '.ke_table('faction_aspects').' WHERE faction=%s AND language=%s',$faction,$language),ARRAY_A);
    foreach($rows as $row)if(!isset($ids[(int)$row['id']]))ke_require_value(!in_array($row['name'],$names,true),'Nazwa należy do usuwanego lub wycofanego aspektu.');
    if($current['items']!==$values){
        // Temporary names allow atomic swaps of names without changing IDs.
        foreach($current['items'] as $item)ke_db_write('update','faction_aspects',['name'=>'~'.wp_generate_uuid4()],['id'=>$item['id']]);
        foreach($current['items'] as $item)if(!isset($ids[$item['id']]))ke_db_write('update','faction_aspects',['name'=>$item['name'],'active'=>0],['id'=>$item['id']]);
        foreach($values as $item){
            $data=['name'=>$item['name'],'sort_order'=>$item['order']];
            if($item['id']===null)ke_db_write('insert','faction_aspects',$data+['faction'=>$faction,'language'=>$language,'active'=>1]);
            else ke_db_write('update','faction_aspects',$data,['id'=>$item['id']]);
        }
        $result=ke_faction_aspects_read($faction,$language);
        ke_db_write('insert','faction_aspect_events',['faction'=>$faction,'language'=>$language,'document'=>wp_json_encode($result['items'],JSON_UNESCAPED_UNICODE),'source'=>$source===null?null:wp_json_encode($source,JSON_UNESCAPED_UNICODE),'created_at'=>current_time('mysql',true),'created_by'=>get_current_user_id()]);
    }
    $result=ke_faction_aspects_read($faction,$language);ke_db_query('COMMIT');return $result;
}
function ke_faction_aspects_put($request) {
    [$faction,$language]=ke_faction_aspects_scope($request);$input=$request->get_json_params();
    return ke_faction_aspects_save($faction,$language,$input['items']??null,$input['revision']??null);
}
add_action('rest_api_init',function(){
    foreach(['GET'=>'ke_faction_aspects_get','PUT'=>'ke_faction_aspects_put'] as $method=>$callback)
        register_rest_route('klanarchia-editor/v1','/aspects/factions/(?P<faction>soldaci|mechanisci|hanza|rytualisci)',['methods'=>$method,'permission_callback'=>'ke_can_access','callback'=>function($request)use($callback){return ke_api_run($callback,$request);}]);
});
if(defined('WP_CLI')&&WP_CLI)WP_CLI::add_command('ke faction-aspects-init',function(){
    if(!ke_can_manage_templates())WP_CLI::error('Administrator required');
    try{ke_faction_aspects_migrate();WP_CLI::success('Faction aspect IDs ready.');}
    catch(Throwable $error){global $wpdb;$wpdb->query('ROLLBACK');WP_CLI::error($error->getMessage());}
});
