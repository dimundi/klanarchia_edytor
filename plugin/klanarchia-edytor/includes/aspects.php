<?php
if (!defined('ABSPATH')) exit;

function ke_extract_aspects($text) {
    preg_match_all('/\\[aspekt:\\s*((?:[^\\[\\]]|\\[[^\\[\\]]*\\])*)\\]/u', $text, $matches);
    $names = [];
    foreach ($matches[1] as $value) {
        $name = ke_talent_search_plain($value);
        if ($name !== '') $names[] = $name;
    }
    return $names;
}

function ke_aspects_detect($request) {
    global $wpdb;
    ke_talents_ready();
    $language = ke_api_language($request);
    $rows = $wpdb->get_results($wpdb->prepare(
        "SELECT t.code, COALESCE(x.name,pl.name,'') AS name,
        COALESCE(x.flavor_description,pl.flavor_description,'') AS flavor,
        COALESCE(x.description,pl.description,'') AS mechanics
        FROM ".ke_table('talents')." t
        JOIN ".ke_table('talent_versions')." v ON v.id=t.current_version_id
        LEFT JOIN ".ke_table('talent_texts')." x ON x.talent_version_id=v.id AND x.language=%s
        LEFT JOIN ".ke_table('talent_texts')." pl ON pl.talent_version_id=v.id AND pl.language='pl'
        WHERE t.archived_at IS NULL ORDER BY t.code", $language
    ), ARRAY_A);
    if ($wpdb->last_error) throw new RuntimeException('Nie udało się odczytać talentów.');
    $aspects = [];
    foreach ($rows as $row) {
        foreach (ke_extract_aspects($row['flavor']."\n".$row['mechanics']) as $name) {
            $key = 'aspect:'.$name;
            if (!isset($aspects[$key])) $aspects[$key] = ['name'=>$name, 'occurrences'=>0, 'talents'=>[]];
            $aspects[$key]['occurrences']++;
            $aspects[$key]['talents'][$row['code']] = ['code'=>$row['code'], 'name'=>$row['name']];
        }
    }
    $items = array_values($aspects);
    foreach ($items as &$item) $item['talents'] = array_values($item['talents']);
    unset($item);
    return ['items'=>$items, 'scannedTalents'=>count($rows), 'checkedAt'=>gmdate('c')];
}

add_action('rest_api_init', function () {
    register_rest_route('klanarchia-editor/v1', '/aspects/detect', [
        'methods'=>'GET', 'permission_callback'=>'ke_can_access',
        'callback'=>function ($request) { return ke_api_run('ke_aspects_detect', $request); }
    ]);
});
