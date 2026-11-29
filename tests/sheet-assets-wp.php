<?php
if(!in_array(wp_get_environment_type(),['local','development'],true))throw new RuntimeException('Local DEV required');
global $wpdb;
$previous=get_current_user_id();$admin=(int)get_users(['role'=>'administrator','number'=>1,'fields'=>'ID'])[0];
$file=wp_tempnam('ke-private-test');$asset=null;
function ke_asset_assert($value,$message){if(!$value)throw new RuntimeException($message);}
try {
    wp_set_current_user($admin);
    $attachments=(int)$wpdb->get_var("SELECT COUNT(*) FROM {$wpdb->posts} WHERE post_type='attachment'");
    $bytes=base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=');file_put_contents($file,$bytes);
    $asset=ke_sheet_store_file(['name'=>'ke-private-test.png','tmp_name'=>$file,'error'=>0],false);
    $row=ke_sheet_asset_row($asset['id']);$stored=ke_sheet_asset_file($row);
    ke_asset_assert(!str_starts_with($stored,realpath(ABSPATH).'/'),'File stored publicly');
    ke_asset_assert(hash_file('sha256',$stored)===hash('sha256',$bytes),'Original image bytes changed');
    ke_asset_assert((int)$wpdb->get_var("SELECT COUNT(*) FROM {$wpdb->posts} WHERE post_type='attachment'")===$attachments,'Media attachment created');
    ke_asset_assert(str_contains($asset['url'],'/sheet-assets/'),'Wrong asset endpoint');
    $request=fn()=>new WP_REST_Request('GET','/klanarchia-editor/v1/sheet-assets/'.$asset['id']);
    $response=rest_do_request($request());ke_asset_assert($response->get_status()===200,'Admin read rejected');
    $listing=new WP_REST_Request('GET','/klanarchia-editor/v1/sheet-assets');$listing->set_param('search','ke-private-test.png');
    $listed=rest_do_request($listing);ke_asset_assert($listed->get_status()===200,'Library listing failed');
    $data=$listed->get_data();ke_asset_assert(in_array($asset['id'],array_column($data['items'],'id'),true),'Uploaded asset missing from library');
    ke_asset_assert($asset['name']==='ke-private-test.png','Missing original name');
    $listing->set_param('search','not-existing-'.wp_generate_uuid4());ke_asset_assert(rest_do_request($listing)->get_data()['items']===[],'Library search ignored');
    $headers=$response->get_headers();ke_asset_assert(str_contains($headers['Cache-Control'],'no-store'),'Publicly cacheable response');
    ke_asset_assert($headers['Content-Type']==='image/png','Incorrect MIME');
    ke_asset_assert(!str_contains(wp_json_encode($asset),ke_sheet_asset_directory()),'Storage path exposed');
    $user=wp_get_current_user();$user->allcaps['manage_options']=false;$user->allcaps['klanarchia_editor_creator']=true;
    ke_asset_assert(rest_do_request($request())->get_status()===200,'Creator read rejected');
    $delete=new WP_REST_Request('DELETE','/klanarchia-editor/v1/sheet-assets/'.$asset['id']);
    ke_asset_assert(rest_do_request($delete)->get_status()>=400,'Creator without admin deleted asset');
    $user->allcaps['klanarchia_editor_creator']=false;
    ke_asset_assert(rest_do_request($request())->get_status()>=400,'Account without editor access allowed');
    ke_asset_assert(rest_do_request($listing)->get_status()>=400,'Library exposed to account without access');
    wp_set_current_user(0);ke_asset_assert(rest_do_request($request())->get_status()>=400,'Anonymous read allowed');
    ke_asset_assert(rest_do_request($delete)->get_status()>=400,'Anonymous asset deletion allowed');
    ke_asset_assert(rest_do_request($listing)->get_status()>=400,'Anonymous library access allowed');
    wp_set_current_user($admin);
    file_put_contents($file,'not an image');
    try{ke_sheet_store_file(['name'=>'fake.png','tmp_name'=>$file,'error'=>0],false);throw new RuntimeException('Invalid file accepted');}catch(KE_Request_Error $e){ke_asset_assert($e->status===400,'Incorrect upload rejection');}
    ke_asset_assert(rest_do_request($delete)->get_status()===200,'Admin deletion rejected');
    $listing->set_param('search','ke-private-test.png');
    ke_asset_assert(!in_array($asset['id'],array_column(rest_do_request($listing)->get_data()['items'],'id'),true),'Deleted image still in library');
    ke_asset_assert(rest_do_request($request())->get_status()===200&&is_file($stored),'Deleting from library broke template image');
    echo "PASS: private directory, unchanged original bytes, no Media entry, library listing/search, authenticated read, no public cache, role checks, upload validation.\n";
}finally{
    if($asset){$row=ke_sheet_asset_row($asset['id']);wp_delete_file(ke_sheet_asset_file($row));ke_db_write('delete','sheet_assets',['uuid'=>$asset['id']]);}
    wp_delete_file($file);wp_set_current_user($previous);
}
