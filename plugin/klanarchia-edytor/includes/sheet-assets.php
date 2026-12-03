<?php
if (!defined('ABSPATH')) exit;

function ke_sheet_asset_directory($create=false) {
    $configured=defined('KLANARCHIA_EDITOR_ASSET_DIR')?KLANARCHIA_EDITOR_ASSET_DIR:getenv('KLANARCHIA_EDITOR_ASSET_DIR');
    if (!is_string($configured)||$configured===''||!str_starts_with($configured,'/')||preg_match('~(^|/)\.\.(/|$)~',$configured)) throw new KE_Request_Error('Brak konfiguracji prywatnego katalogu grafik.',503);
    $configured=rtrim($configured,'/');
    foreach([realpath(ABSPATH),realpath($_SERVER['DOCUMENT_ROOT']??ABSPATH)] as $public) {
        if($public && ($configured===$public||str_starts_with($configured,rtrim($public,'/').'/')))throw new KE_Request_Error('Katalog grafik musi znajdować się poza publiczną stroną.',503);
    }
    if($create&&!is_dir($configured)&&!wp_mkdir_p($configured))throw new RuntimeException('Cannot create private asset directory');
    $path=realpath($configured);
    if(!$path||!is_dir($path))throw new KE_Request_Error('Prywatny katalog grafik jest niedostępny.',503);
    foreach([realpath(ABSPATH),realpath($_SERVER['DOCUMENT_ROOT']??ABSPATH)] as $public) {
        if($public&&($path===$public||str_starts_with($path,rtrim($public,'/').'/')))throw new KE_Request_Error('Katalog grafik musi znajdować się poza publiczną stroną.',503);
    }
    return $path;
}
// CLI maintenance must leave cache and locks readable/writable by the web owner.
function ke_sheet_asset_permissions($path,$mode=0640){
    chmod($path,$mode);
    if(function_exists('posix_geteuid')&&posix_geteuid()===0){$directory=ke_sheet_asset_directory();chown($path,fileowner($directory));chgrp($path,filegroup($directory));}
}
function ke_sheet_assets_init() {
    global $wpdb;ke_sheet_asset_directory(true);
    require_once ABSPATH.'wp-admin/includes/upgrade.php';
    dbDelta('CREATE TABLE '.ke_table('sheet_assets')." (
        uuid char(36) NOT NULL,
        storage_name varchar(80) NOT NULL,
        original_name varchar(255) NOT NULL,
        mime_type varchar(32) NOT NULL,
        width int unsigned NOT NULL,
        height int unsigned NOT NULL,
        byte_size bigint unsigned NOT NULL,
        sha256 char(64) NOT NULL,
        legacy_attachment_id bigint unsigned NULL,
        created_at datetime NOT NULL,
        created_by bigint unsigned NOT NULL,
        archived_at datetime NULL,
        PRIMARY KEY  (uuid),
        UNIQUE KEY legacy_attachment_id (legacy_attachment_id)
    ) ENGINE=InnoDB ".$wpdb->get_charset_collate().';');
    if($wpdb->last_error)throw new RuntimeException('Private asset schema failed');
    update_option('ke_sheet_assets_schema_version','2',false);
}
function ke_sheet_assets_ready() {
    if(get_option('ke_sheet_assets_schema_version')!=='2')throw new KE_Request_Error('Uruchom inicjalizację prywatnych grafik kreatora.',503);
}
function ke_sheet_asset_row($id) {
    global $wpdb;ke_sheet_assets_ready();
    if(is_int($id)&&$id>0)$row=$wpdb->get_row($wpdb->prepare('SELECT * FROM '.ke_table('sheet_assets').' WHERE legacy_attachment_id=%d',$id),ARRAY_A);
    else{ke_uuid($id);$row=$wpdb->get_row($wpdb->prepare('SELECT * FROM '.ke_table('sheet_assets').' WHERE uuid=%s',$id),ARRAY_A);}
    if(!$row)throw new KE_Request_Error('Nie znaleziono grafiki kreatora.',404);
    return $row;
}
function ke_sheet_asset_file($row) {
    $directory=ke_sheet_asset_directory();
    if(!preg_match('/^[a-f0-9-]{36}\.(png|jpg|webp|svg)$/D',$row['storage_name']))throw new KE_Request_Error('Nieprawidłowy plik grafiki.',404);
    $path=realpath($directory.'/'.$row['storage_name']);
    if(!$path||!str_starts_with($path,$directory.'/')||!is_file($path)||!is_readable($path))throw new KE_Request_Error('Plik grafiki jest niedostępny.',404);
    return $path;
}
function ke_sheet_asset_info($row) {
    return ['id'=>$row['uuid'],'name'=>$row['original_name'],'url'=>rest_url('klanarchia-editor/v1/sheet-assets/'.$row['uuid']),'width'=>(int)$row['width'],'height'=>(int)$row['height']];
}
function ke_sheet_store_file($file,$uploaded=true) {
    ke_sheet_assets_ready();$directory=ke_sheet_asset_directory();
    if(!$uploaded&&(!defined('WP_CLI')||!WP_CLI))throw new RuntimeException('Non-upload import is CLI-only');
    ke_require_value(is_array($file)&&($file['error']??UPLOAD_ERR_NO_FILE)===UPLOAD_ERR_OK&&isset($file['tmp_name']),'Nie udało się odebrać pliku.');
    if($uploaded)ke_require_value(is_uploaded_file($file['tmp_name']),'Nieprawidłowy upload.');
    $size=filesize($file['tmp_name']);ke_require_value($size>0&&$size<=32*1024*1024,'Maksymalny rozmiar grafiki to 32 MB.');
    $dimensions=wp_getimagesize($file['tmp_name']);$extensions=['image/png'=>'png','image/jpeg'=>'jpg','image/webp'=>'webp'];
    ke_require_value($dimensions&&isset($extensions[$dimensions['mime']??''])&&$dimensions[0]>0&&$dimensions[1]>0&&$dimensions[0]*$dimensions[1]<=40000000,'Wybierz PNG, JPG lub WebP do 40 mln pikseli.');
    global $wpdb;
    $sha=hash_file('sha256',$file['tmp_name']);
    // Serialize lookup and creation across simultaneous identical uploads.
    $lock=fopen($directory.'/.upload.lock','c');
    if(!$lock)throw new KE_Request_Error('Nie można otworzyć blokady biblioteki grafik.',503);
    ke_sheet_asset_permissions($directory.'/.upload.lock');
    if(!flock($lock,LOCK_EX)){fclose($lock);throw new KE_Request_Error('Biblioteka grafik jest chwilowo zajęta.',503);}
    try {
    $existing=$wpdb->get_row($wpdb->prepare('SELECT * FROM '.ke_table('sheet_assets').' WHERE sha256=%s ORDER BY archived_at IS NULL DESC, created_at ASC LIMIT 1',$sha),ARRAY_A);
    if($wpdb->last_error)throw new RuntimeException('Asset duplicate lookup failed');
    if($existing){
        ke_sheet_asset_file($existing);
        if($existing['archived_at']!==null)ke_db_write('update','sheet_assets',['archived_at'=>null],['uuid'=>$existing['uuid']]);
        return ke_sheet_asset_info($existing);
    }
    $id=wp_generate_uuid4();$storage=$id.'.'.$extensions[$dimensions['mime']];$destination=$directory.'/'.$storage;
    $ok=$uploaded?move_uploaded_file($file['tmp_name'],$destination):copy($file['tmp_name'],$destination);
    if(!$ok)throw new KE_Request_Error('Nie udało się zapisać prywatnej grafiki.',500);
    ke_sheet_asset_permissions($destination);
    try {
        ke_db_write('insert','sheet_assets',['uuid'=>$id,'storage_name'=>$storage,'original_name'=>mb_substr(sanitize_file_name(basename($file['name']??'grafika')),0,255),'mime_type'=>$dimensions['mime'],'width'=>(int)$dimensions[0],'height'=>(int)$dimensions[1],'byte_size'=>$size,'sha256'=>$sha,'created_at'=>current_time('mysql',true),'created_by'=>get_current_user_id()]);
    }catch(Throwable $e){unlink($destination);throw $e;}
    return ke_sheet_asset_info(ke_sheet_asset_row($id));
    } finally {flock($lock,LOCK_UN);fclose($lock);}
}
// Derived private previews never replace originals used for cards or printing.
function ke_sheet_asset_preview($row) {
    $source=ke_sheet_asset_file($row);
    if($row['mime_type']==='image/svg+xml')return [$source,$row['mime_type']];
    $directory=ke_sheet_asset_directory().'/previews';
    if(!is_dir($directory)&&!wp_mkdir_p($directory))throw new RuntimeException('Cannot create preview directory');
    ke_sheet_asset_permissions($directory,0750);
    $path=$directory.'/'.$row['uuid'].'-'.$row['sha256'].'.png';
    if(!is_file($path)){
        $lock=fopen($path.'.lock','c');
        if(!$lock)throw new RuntimeException('Cannot open preview lock');
        ke_sheet_asset_permissions($path.'.lock');
        if(!flock($lock,LOCK_EX)){fclose($lock);throw new RuntimeException('Cannot lock preview');}
        try{if(!is_file($path)){
            $image=wp_get_image_editor($source);
            if(is_wp_error($image))throw new RuntimeException('Cannot open preview image');
            if((int)$row['width']>320||(int)$row['height']>320){$resized=$image->resize(320,320,false);if(is_wp_error($resized))throw new RuntimeException('Cannot resize preview');}
            $saved=$image->save($path.'.tmp.png','image/png');
            if(is_wp_error($saved))throw new RuntimeException('Cannot save preview');
            ke_sheet_asset_permissions($saved['path']);
            if(!rename($saved['path'],$path))throw new RuntimeException('Cannot publish preview');
        }}finally{flock($lock,LOCK_UN);fclose($lock);}
    }
    return [$path,'image/png'];
}
function ke_sheet_asset_delivery($row,$request){return $request->get_param('preview')==='1'?ke_sheet_asset_preview($row):[ke_sheet_asset_file($row),$row['mime_type']];}
function ke_sheet_asset_response($r) {
    try {
        $row=ke_sheet_asset_row($r['uuid']);[$path,$mime]=ke_sheet_asset_delivery($row,$r);
        return new WP_REST_Response(null,200,[
            'Content-Type'=>$mime,'Content-Length'=>(string)filesize($path),
            'Content-Disposition'=>'inline; filename="'.$row['storage_name'].'"',
            'Cache-Control'=>'private, no-store, max-age=0, must-revalidate','Pragma'=>'no-cache','Expires'=>'0',
            'Vary'=>'Cookie, X-WP-Nonce','X-Content-Type-Options'=>'nosniff'
        ]+($row['mime_type']==='image/svg+xml'?['Content-Security-Policy'=>"default-src 'none'; style-src 'unsafe-inline'; sandbox"]:[]));
    }catch(Throwable $e){return new WP_Error('ke_asset',$e instanceof KE_Request_Error?$e->getMessage():'Nie udało się odczytać grafiki.',['status'=>$e instanceof KE_Request_Error?$e->status:500]);}
}
function ke_sheet_archive_asset($r) {
    $row=ke_sheet_asset_row($r['uuid']);
    // Keep originals available to saved templates, history and unsaved editor copies.
    ke_db_write('update','sheet_assets',['archived_at'=>current_time('mysql',true)],['uuid'=>$row['uuid']]);
    return ['deleted'=>true,'id'=>$row['uuid']];
}
add_action('rest_api_init',function(){
    register_rest_route('klanarchia-editor/v1','/sheet-assets',['methods'=>'GET','permission_callback'=>'ke_can_access','callback'=>function($r){return ke_api_run(function()use($r){
        global $wpdb;ke_sheet_assets_ready();
        $page=max(1,min(100000,(int)($r->get_param('page')??1)));
        $search=mb_substr(sanitize_text_field($r->get_param('search')??''),0,255);
        $previews=$r->get_param('previews')==='1';$limit=$previews?24:50;
        $rows=$wpdb->get_results($wpdb->prepare('SELECT * FROM '.ke_table('sheet_assets').' WHERE archived_at IS NULL AND original_name LIKE %s ORDER BY created_at DESC, uuid DESC LIMIT %d OFFSET %d','%'.$wpdb->esc_like($search).'%', $limit+1,($page-1)*$limit),ARRAY_A);
        if($wpdb->last_error)throw new RuntimeException('Asset listing failed');
        $items=[];foreach(array_slice($rows,0,$limit) as $row){$item=ke_sheet_asset_info($row);if($previews){try{[$path,$mime]=ke_sheet_asset_preview($row);$item['preview']='data:'.$mime.';base64,'.base64_encode(file_get_contents($path));}catch(Throwable $e){$item['preview']='';}}$items[]=$item;}
        return ['items'=>$items,'hasMore'=>count($rows)>$limit];
    },$r);}]);
    register_rest_route('klanarchia-editor/v1','/sheet-assets/(?P<uuid>[a-f0-9-]{36})',['methods'=>'GET','permission_callback'=>'ke_can_read_card_asset','callback'=>'ke_sheet_asset_response']);
    register_rest_route('klanarchia-editor/v1','/sheet-assets/(?P<uuid>[a-f0-9-]{36})',['methods'=>'DELETE','permission_callback'=>'ke_can_manage_templates','callback'=>fn($r)=>ke_api_run('ke_sheet_archive_asset',$r)]);
});
add_filter('rest_pre_serve_request',function($served,$result,$request,$server){
    if($served||$result->get_status()!==200||!in_array($request->get_method(),['GET','HEAD'],true)||!preg_match('~^/klanarchia-editor/v1/sheet-assets/[a-f0-9-]{36}$~D',$request->get_route()))return $served;
    // Permissions and REST nonce validation have completed before this hook.
    if(!ke_can_read_card_asset($request))return $served;
    [$path]=ke_sheet_asset_delivery(ke_sheet_asset_row($request['uuid']),$request);
    if($request->get_method()==='GET')readfile($path);
    return true;
},10,4);
if(defined('WP_CLI')&&WP_CLI)WP_CLI::add_command('ke sheet-assets-init',function(){try{ke_sheet_assets_init();WP_CLI::success('Private sheet asset storage ready.');}catch(Throwable $e){WP_CLI::error($e->getMessage());}});
