<?php
if(!in_array(wp_get_environment_type(),['local','development'],true))throw new RuntimeException('DEV only');
global $wpdb;$before=get_current_user_id();$asset=null;$preview=null;$file=wp_tempnam('preview-qa');
function ke_preview_assert($ok,$message){if(!$ok)throw new RuntimeException($message);}
try{
 wp_set_current_user((int)get_users(['role'=>'administrator','number'=>1,'fields'=>'ID'])[0]);
 $image=imagecreatetruecolor(800,600);
 for($y=0;$y<600;$y++){ $bytes=random_bytes(2400);for($x=0;$x<800;$x++)imagesetpixel($image,$x,$y,(ord($bytes[$x*3])<<16)|(ord($bytes[$x*3+1])<<8)|ord($bytes[$x*3+2])); }
 imagepng($image,$file);unset($image);$sha=hash_file('sha256',$file);
 $count=(int)$wpdb->get_var('SELECT COUNT(*) FROM '.ke_table('sheet_assets'));
 $asset=ke_sheet_store_file(['name'=>'qa-preview-'.wp_generate_uuid4().'.png','tmp_name'=>$file,'error'=>0],false);
 $again=ke_sheet_store_file(['name'=>'different-name.png','tmp_name'=>$file,'error'=>0],false);
 ke_preview_assert($asset['id']===$again['id'],'Duplicate ID created');
 ke_preview_assert((int)$wpdb->get_var('SELECT COUNT(*) FROM '.ke_table('sheet_assets'))===$count+1,'Duplicate row created');
 $row=ke_sheet_asset_row($asset['id']);$original=ke_sheet_asset_file($row);
 ke_preview_assert(fileowner($original)===fileowner(ke_sheet_asset_directory()),'Upload owned by wrong user');
 ke_preview_assert(fileowner(ke_sheet_asset_directory().'/.upload.lock')===fileowner(ke_sheet_asset_directory()),'Upload lock owned by wrong user');
 [$preview,$mime]=ke_sheet_asset_preview($row);$size=getimagesize($preview);
 ke_preview_assert($size[0]===320&&$size[1]===240&&$mime==='image/png','Incorrect preview dimensions');
 ke_preview_assert(filesize($preview)<filesize($original)/3,'Preview not sufficiently smaller');
 ke_preview_assert(hash_file('sha256',$original)===$sha,'Original changed');
 ke_preview_assert(ke_sheet_asset_preview($row)[0]===$preview,'Preview cache not reused');
 $r=new WP_REST_Request('GET','/klanarchia-editor/v1/sheet-assets/'.$asset['id']);$r->set_param('preview','1');
 $response=rest_do_request($r);ke_preview_assert($response->get_status()===200,'Preview REST failed');ke_preview_assert((int)$response->get_headers()['Content-Length']===filesize($preview),'REST sent original');
 ke_sheet_archive_asset(['uuid'=>$asset['id']]);$restored=ke_sheet_store_file(['name'=>'again.png','tmp_name'=>$file,'error'=>0],false);ke_preview_assert($restored['id']===$asset['id']&&ke_sheet_asset_row($asset['id'])['archived_at']===null,'Archived file duplicated');
 wp_set_current_user(0);ke_preview_assert(rest_do_request($r)->get_status()>=400,'Anonymous preview allowed');
 echo 'PASS: renamed duplicate reuses UUID, one row, archived asset restored, 320x240 preview, '.filesize($original).' → '.filesize($preview).' bytes, unchanged original, private REST and cached preview.'.PHP_EOL;
}finally{
 if($asset){$row=ke_sheet_asset_row($asset['id']);wp_delete_file(ke_sheet_asset_file($row));ke_db_write('delete','sheet_assets',['uuid'=>$asset['id']]);}
 if($preview){wp_delete_file($preview);wp_delete_file($preview.'.lock');}wp_delete_file($file);wp_set_current_user($before);
}
