<?php
// Run with: wp eval-file /path/to/tests/world-languages-wp.php --user=1 --allow-root
if (!defined('WP_CLI') || !WP_CLI || !ke_can_manage_templates()) throw new RuntimeException('Local administrator CLI required.');
global $wpdb;
$prefix = 'QA-language-'.bin2hex(random_bytes(6));
$createdIds = [];
function ke_language_test_assert($value,$message) { if (!$value) throw new RuntimeException($message); }
function ke_language_test_error($status,$callback) {
    global $wpdb;
    try { $callback(); } catch (KE_Request_Error $error) { $wpdb->query('ROLLBACK'); ke_language_test_assert($error->status===$status,'Wrong error status'); return; }
    throw new RuntimeException('Expected request error');
}
try {
    $input=['name'=>$prefix,'kind'=>'language','description'=>'QA','factions'=>[['faction'=>'soldaci']]];
    $created=ke_world_language_save($input);
    $id=(int)$wpdb->get_var($wpdb->prepare('SELECT id FROM '.ke_table('world_languages').' WHERE name=%s',$prefix));
    $createdIds[]=$id;
    ke_language_test_assert($id>0&&$created['id']===$id&&$created['revision']===1,'Create failed');
    ke_language_test_error(409,fn()=>ke_world_language_save($input));
    ke_language_test_error(400,fn()=>ke_world_language_save(['name'=>$prefix.'-unknown','kind'=>'language','factions'=>[['faction'=>'unknown']]]));
    ke_language_test_error(400,fn()=>ke_world_language_save(['name'=>$prefix.'-dup','kind'=>'language','factions'=>[['faction'=>'soldaci'],['faction'=>'soldaci']]]));
    $input['name']=$prefix.'-renamed';
    $input['factions'][]=['faction'=>'mechanisci'];
    $saved=ke_world_language_save($input,$id,$created['revision']);
    ke_language_test_assert($saved['revision']===2&&count($saved['factions'])===2,'Update failed');
    ke_language_test_assert((int)$wpdb->get_var($wpdb->prepare('SELECT id FROM '.ke_table('world_languages').' WHERE name=%s',$input['name']))===$id,'Rename changed relation ID');
    $joined=$wpdb->get_results($wpdb->prepare('SELECT f.code,l.name FROM '.ke_table('faction_languages').' fl JOIN '.ke_table('factions').' f ON f.code=fl.faction_code JOIN '.ke_table('world_languages').' l ON l.id=fl.language_id WHERE l.id=%d',$id),ARRAY_A);
    ke_language_test_assert(count($joined)===2&&$joined[0]['name']===$input['name'],'Relational join failed after rename');
    ke_language_test_error(409,fn()=>ke_world_language_save($input,$id,1));
    $wpdb->suppress_errors(true);
    $invalid=$wpdb->insert(ke_table('faction_languages'),['faction_code'=>'not-a-faction','language_id'=>$id]);
    $wpdb->suppress_errors(false);
    ke_language_test_assert($invalid===false,'Foreign key did not reject unknown faction');
    $request=new WP_REST_Request('DELETE');
    $request->set_body(wp_json_encode(['id'=>$id,'revision'=>2]));
    $request->set_header('Content-Type','application/json');
    $archived=ke_world_languages_delete($request);
    ke_language_test_assert(!$archived['active']&&$archived['revision']===3,'Archive failed');
    ke_language_test_assert((int)$wpdb->get_var($wpdb->prepare('SELECT COUNT(*) FROM '.ke_table('faction_languages').' WHERE language_id=%d',$id))===2,'Archive lost relations');
    ke_language_test_assert((int)$wpdb->get_var($wpdb->prepare('SELECT COUNT(*) FROM '.ke_table('world_language_events').' WHERE language_id=%d',$id))===3,'History incomplete');
    $before=(int)$wpdb->get_var('SELECT COUNT(*) FROM '.ke_table('world_languages'));
    ke_world_languages_migrate();
    ke_language_test_assert((int)$wpdb->get_var('SELECT COUNT(*) FROM '.ke_table('world_languages'))===$before,'Migration not idempotent');
    wp_set_current_user(0);
    foreach (['GET','POST','PUT','DELETE'] as $method) ke_language_test_assert(rest_do_request(new WP_REST_Request($method,'/klanarchia-editor/v1/world-languages'))->get_status()>=400,'Anonymous access allowed');
    echo "OK: CRUD, rename preserves relations, duplicate and faction validation, revision conflicts, FK, archive preserves links, history, idempotence and access checks.\n";
} finally {
    $wpdb->query('ROLLBACK');
    foreach ($createdIds as $id) {
        ke_db_write('delete','world_language_events',['language_id'=>$id]);
        ke_db_write('delete','faction_languages',['language_id'=>$id]);
        ke_db_write('delete','world_languages',['id'=>$id]);
    }
}
