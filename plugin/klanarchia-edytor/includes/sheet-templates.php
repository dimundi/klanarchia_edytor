<?php
if (!defined('ABSPATH')) exit;

function ke_sheet_klanarchia_kinds(){return ['klanarchiaName','klanarchiaBond','klanarchiaHeat','klanarchiaGoal','klanarchiaGoalProgress','klanarchiaGlory','klanarchiaStatus','klanarchiaPopulation','klanarchiaTitles','klanarchiaShame','klanarchiaShameTrack','klanarchiaFavours','klanarchiaLifestyle'];}
function ke_sheet_checkbox_count($kind){return ['heat'=>3,'darkInstinct'=>3,'aspectUses'=>3,'experience'=>5,'threat'=>5,'klanarchiaGoalProgress'=>5,'klanarchiaGlory'=>5,'klanarchiaShameTrack'=>5,'klanarchiaFavours'=>6,'klanarchiaLifestyle'=>3][$kind]??0;}
function ke_sheet_number_max($kind){return ['resources'=>9,'trait'=>9,'advantageTokens'=>3,'klanarchiaHeat'=>10,'klanarchiaStatus'=>10][$kind]??null;}
function ke_sheet_text_kind($kind){return in_array($kind,['cardName','text','characterName','clan','scar','clanRelations','notableAspects','klanarchiaName','klanarchiaBond','klanarchiaGoal','klanarchiaTitles','klanarchiaShame'],true);}


// Graphic layers are separate from the later mechanical fields and card content.
function ke_sheet_background($id) {
    if($id===null)return null;
    return ke_sheet_asset_info(ke_sheet_asset_row($id));
}
function ke_sheet_legacy_document($d) {
    ke_require_value(is_array($d) && in_array($d['schemaVersion']??null,[1,2],true) && ($d['kind']??null) === 'sheet-template', 'Nieprawidłowy format szablonu.');
    $name = $d['name']??null;
    ke_require_value(is_string($name) && trim($name)!=='' && mb_strlen($name)<=120, 'Podaj nazwę szablonu (do 120 znaków).');
    ke_require_value(($d['page']??null) === 'A4', 'Na tym etapie obsługujemy pionową stronę A4.');
    ke_require_value(isset($d['fields']) && is_array($d['fields']) && $d['fields'] === [], 'Rozmieszczanie pól będzie dostępne w kolejnym etapie.');
    // Read old one-image documents without rewriting their history or changing the image position.
    if ($d['schemaVersion']===1) {
        ke_require_value(array_key_exists('backgroundId',$d), 'Brak ustawienia tła.');
        $image=ke_sheet_background($d['backgroundId']);$d['layers']=[];
        if ($image) {
            $ratio=min(595.2756/$image['width'],841.8898/$image['height']);
            $w=$image['width']*$ratio;$h=$image['height']*$ratio;
            $d['layers'][]=['id'=>'background','name'=>'Tło','imageId'=>$image['id'],'x'=>(595.2756-$w)/2,'y'=>(841.8898-$h)/2,'width'=>$w,'height'=>$h,'visible'=>true,'locked'=>false,'opacity'=>1];
        }
    } else {
        ke_require_value(!array_key_exists('type',$d) && !array_key_exists('faction',$d) && !array_key_exists('backgroundId',$d), 'Frakcja i archetyp należą do karty, nie do szablonu.');
    }
    ke_require_value(is_array($d['layers']??null) && array_is_list($d['layers']) && count($d['layers'])<=30, 'Nieprawidłowe warstwy (maksymalnie 30).');
    $layers=[];$ids=[];
    foreach ($d['layers'] as $layer) {
        ke_require_value(is_array($layer),'Nieprawidłowa warstwa.');
        $id=$layer['id']??null;
        ke_require_value(is_string($id) && preg_match('/^[a-zA-Z0-9_-]{1,120}$/D',$id) && !isset($ids[$id]), 'Warstwa musi mieć unikalne ID.');$ids[$id]=true;
        $label=$layer['name']??null;
        ke_require_value(is_string($label) && trim($label)!=='' && mb_strlen($label)<=120,'Podaj nazwę warstwy (do 120 znaków).');
        $image=ke_sheet_background($layer['imageId']??null);
        ke_require_value($image!==null,'Warstwa musi wskazywać grafikę.');
        $next=['id'=>$id,'name'=>trim($label),'imageId'=>$image['id']];
        foreach (['x','y'] as $key) {ke_number($layer[$key]??null,-2000,2000);$next[$key]=$layer[$key];}
        foreach (['width','height'] as $key) {ke_number($layer[$key]??null,.1,2000);$next[$key]=$layer[$key];}
        foreach (['visible','locked'] as $key) {ke_require_value(is_bool($layer[$key]??null),'Nieprawidłowy stan warstwy.');$next[$key]=$layer[$key];}
        ke_number($layer['opacity']??null,0,1);$next['opacity']=$layer['opacity'];
        $layers[]=$next;
    }
    return ['schemaVersion'=>2,'kind'=>'sheet-template','name'=>trim($name),'page'=>'A4','layers'=>$layers,'fields'=>[]];
}
function ke_sheet_key($value) {
    ke_require_value(is_string($value) && preg_match('/^[a-zA-Z0-9_-]{1,120}$/D',$value), 'Nieprawidłowe ID.');
    return $value;
}
function ke_validate_sheet($d) {
    if (is_array($d) && in_array($d['schemaVersion']??null,[1,2],true)) {
        $old=ke_sheet_legacy_document($d);$layers=[];$components=[];
        foreach($old['layers'] as $layer) {
            $layers[]=['id'=>$layer['id'],'name'=>$layer['name'],'visible'=>$layer['visible'],'locked'=>$layer['locked']];
            $component=['id'=>'image-'.substr(hash('sha256',$layer['id']),0,24),'layerId'=>$layer['id'],'kind'=>'image','name'=>$layer['name'],'imageId'=>$layer['imageId'],'visible'=>true,'locked'=>false];
            foreach(['x','y','width','height','opacity'] as $key)$component[$key]=$layer[$key];
            $components[]=$component;
        }
        if(!$layers)$layers[]=['id'=>'layer-1','name'=>'Warstwa 1','visible'=>true,'locked'=>false];
        $d=['schemaVersion'=>3,'kind'=>'sheet-template','name'=>$old['name'],'page'=>'A4','layers'=>$layers,'components'=>$components];
    }
    ke_require_value(is_array($d) && in_array($d['schemaVersion']??null,[3,4],true) && ($d['kind']??null)==='sheet-template','Nieprawidłowy szablon.');
    $name=$d['name']??null;
    ke_require_value(is_string($name) && trim($name)!=='' && mb_strlen($name)<=120,'Podaj nazwę szablonu (do 120 znaków).');
    ke_require_value(($d['page']??null)==='A4','Na tym etapie obsługujemy pionową stronę A4.');
    foreach(['type','faction','backgroundId','fields'] as $key)ke_require_value(!array_key_exists($key,$d),'Nieaktualne ustawienia szablonu.');
    ke_require_value(is_array($d['layers']??null) && array_is_list($d['layers']) && count($d['layers'])>=1 && count($d['layers'])<=30,'Szablon wymaga od 1 do 30 warstw.');
    $variants=$d['variants']??[];ke_require_value(is_array($variants)&&array_is_list($variants)&&count($variants)<=50,'Nieprawidłowa lista wariantów.');$cleanVariants=[];$variantIds=[];$variantNames=[];
    foreach($variants as $variant){ke_require_value(is_array($variant),'Nieprawidłowy wariant.');$variantId=ke_sheet_key($variant['id']??null);$variantName=$variant['name']??null;ke_require_value(is_string($variantName)&&trim($variantName)!==''&&mb_strlen($variantName)<=120,'Podaj nazwę wariantu (do 120 znaków).');$variantName=trim($variantName);$normalized=mb_strtolower($variantName);ke_require_value(!isset($variantIds[$variantId])&&!isset($variantNames[$normalized]),'Powtórzony wariant.');$variantIds[$variantId]=true;$variantNames[$normalized]=true;$cleanVariants[]=['id'=>$variantId,'name'=>$variantName];}
    $layers=[];$layerIds=[];
    foreach($d['layers'] as $layer) {
        ke_require_value(is_array($layer),'Nieprawidłowa warstwa.');$id=ke_sheet_key($layer['id']??null);
        ke_require_value(!isset($layerIds[$id]),'Powtórzone ID warstwy.');$layerIds[$id]=true;
        $label=$layer['name']??null;ke_require_value(is_string($label)&&trim($label)!==''&&mb_strlen($label)<=120,'Podaj nazwę warstwy.');
        foreach(['visible','locked'] as $key)ke_require_value(is_bool($layer[$key]??null),'Nieprawidłowy stan warstwy.');
        $layers[]=['id'=>$id,'name'=>trim($label),'visible'=>$layer['visible'],'locked'=>$layer['locked']];
    }
    ke_require_value(is_array($d['components']??null)&&array_is_list($d['components'])&&count($d['components'])<=500,'Nieprawidłowa lista komponentów.');
    $components=[];$ids=[];$fieldIds=[];$groupIds=[];
    foreach($d['components'] as $c) {
        ke_require_value(is_array($c),'Nieprawidłowy komponent.');$id=ke_sheet_key($c['id']??null);
        ke_require_value(!isset($ids[$id]),'Powtórzone ID komponentu.');$ids[$id]=true;
        $layerId=ke_sheet_key($c['layerId']??null);ke_require_value(isset($layerIds[$layerId]),'Komponent musi należeć do warstwy.');
        $kind=$c['kind']??null;ke_require_value(in_array($kind,array_merge(['image','heat','darkInstinct','cardName','characterName','clan','scar','clanRelations','notableAspects','experience','threat','advantageTokens','resources','trait','aspectUses','checkbox','text','staticText','talent','darkGift','aspect','aspects','languages','language'],ke_sheet_klanarchia_kinds()),true),'Nieznany komponent.');
        $label=$c['name']??null;ke_require_value(is_string($label)&&trim($label)!==''&&mb_strlen($label)<=120,'Podaj nazwę komponentu.');
        $next=['id'=>$id,'layerId'=>$layerId,'kind'=>$kind,'name'=>trim($label)];
        if(isset($c['pairedCheckboxId'])){ke_require_value(ke_sheet_text_kind($kind),'Opis musi być polem tekstowym.');$next['pairedCheckboxId']=ke_sheet_key($c['pairedCheckboxId']);}if(isset($c['variantId'])){$variantId=ke_sheet_key($c['variantId']);ke_require_value(isset($variantIds[$variantId]),'Nieznany wariant elementu.');$next['variantId']=$variantId;}
        if(isset($c['visualGroup']))$next['visualGroup']=ke_sheet_key($c['visualGroup']);
        if(isset($c['visualGroupName'])&&isset($next['visualGroup'])){
            ke_require_value(is_string($c['visualGroupName'])&&trim($c['visualGroupName'])!==''&&mb_strlen($c['visualGroupName'])<=120,'Nieprawidłowa nazwa grupy.');
            $next['visualGroupName']=trim($c['visualGroupName']);
        }
        foreach(['x','y'] as $key){ke_number($c[$key]??null,-2000,2000);$next[$key]=$c[$key];}
        foreach(['width','height'] as $key){ke_number($c[$key]??null,.1,2000);$next[$key]=$c[$key];}
        foreach(['visible','locked'] as $key){ke_require_value(is_bool($c[$key]??null),'Nieprawidłowy stan komponentu.');$next[$key]=$c[$key];}
        ke_number($c['opacity']??null,0,1);$next['opacity']=$c['opacity'];
        if($kind==='image') {
            $image=ke_sheet_background($c['imageId']??null);ke_require_value($image!==null,'Wybierz grafikę.');$next['imageId']=$image['id'];
        } else {
            if(ke_sheet_checkbox_count($kind)) {
                $count=ke_sheet_checkbox_count($kind);
                $positions=$c['heatPositions']??null;
                if(!array_key_exists('heatPositions',$c)){
                    $positions=[['x'=>0,'y'=>0],['x'=>22*$next['width']/58,'y'=>0],['x'=>44*$next['width']/58,'y'=>0]];
                    $next['width']=max(.1,$next['width']*14/58);
                }
                ke_require_value(is_array($positions)&&array_is_list($positions)&&count($positions)===$count,'Nieprawidłowa liczba pozycji checkboxów.');
                $next['heatPositions']=[];
                foreach($positions as $position){
                    ke_require_value(is_array($position),'Nieprawidłowa pozycja checkboxa.');
                    foreach(['x','y'] as $axis)ke_number($position[$axis]??null,-4000,4000);
                    $box=['x'=>$position['x'],'y'=>$position['y']];
                    if(isset($position['visualGroup']))$box['visualGroup']=ke_sheet_key($position['visualGroup']);
                    if(isset($position['visualGroupName'])&&isset($box['visualGroup'])){
                        ke_require_value(is_string($position['visualGroupName'])&&trim($position['visualGroupName'])!==''&&mb_strlen($position['visualGroupName'])<=120,'Nieprawidłowa nazwa grupy.');
                        $box['visualGroupName']=trim($position['visualGroupName']);
                    }
                    foreach(['width','height'] as $axis){$value=$position[$axis]??$next[$axis];ke_number($value,.1,2000);$box[$axis]=$value;}
                    $next['heatPositions'][]=$box;
                }
                $group=ke_sheet_key($c['groupId']??null);ke_require_value(!isset($groupIds[$group]),'Powtórzone ID grupy logicznej.');$groupIds[$group]=true;$next['groupId']=$group;
                ke_require_value(is_array($c['fieldIds']??null)&&array_is_list($c['fieldIds'])&&count($c['fieldIds'])===$count,'Każdy checkbox wymaga osobnego ID pola.');$next['fieldIds']=[];
                foreach($c['fieldIds'] as $field){$field=ke_sheet_key($field);ke_require_value(!isset($fieldIds[$field]),'Powtórzone ID pola.');$fieldIds[$field]=true;$next['fieldIds'][]=$field;}
            } elseif($kind==='staticText') {
                ke_require_value(is_string($c['text']??null)&&mb_strlen($c['text'])<=4000,'Tekst stały może mieć do 4000 znaków.');$next['text']=$c['text'];
            } else {
                $field=ke_sheet_key($c['fieldId']??null);ke_require_value(!isset($fieldIds[$field]),'Powtórzone ID pola.');$fieldIds[$field]=true;$next['fieldId']=$field;
            }
            if(ke_sheet_number_max($kind)!==null&&isset($c['numberColourId'])){global $wpdb;$colour=ke_canonical_colour(ke_uuid($c['numberColourId']));ke_require_value((bool)$wpdb->get_var($wpdb->prepare('SELECT id FROM '.ke_table('colours').' WHERE uuid=%s AND archived_at IS NULL',$colour)),'Wybierz kolor z zapisanej palety.');$next['numberColourId']=$colour;}
            if(ke_sheet_number_max($kind)!==null&&isset($c['numberFontFamily'])){ke_require_value(in_array($c['numberFontFamily'],['handDrawn','libertine','immortal'],true),'Nieznana czcionka liczby.');$next['numberFontFamily']=$c['numberFontFamily'];}
            if($kind==='trait'){ke_require_value(is_string($c['traitKey']??null)&&array_key_exists($c['traitKey'],ke_trait_names()),'Wybierz cechę.');$next['traitKey']=$c['traitKey'];}
            if($kind==='cardName'){$forms=$c['nameForms']??null;ke_require_value(is_array($forms),'Podaj dwie formy nazwy karty.');$next['nameForms']=[];foreach(['masculine','feminine'] as $form){$text=$forms[$form]??null;ke_require_value(is_string($text)&&trim($text)!==''&&mb_strlen($text)<=120,'Podaj obie formy nazwy karty (do 120 znaków).');$next['nameForms'][$form]=trim($text);}}
            if($kind==='staticText'||ke_sheet_text_kind($kind)){
                if(isset($c['sampleText'])){ke_require_value(is_string($c['sampleText'])&&mb_strlen($c['sampleText'])<=4000,'Nieprawidłowy tekst przykładowy.');$next['sampleText']=$c['sampleText'];}
                if(isset($c['textStyle'])){$style=$c['textStyle'];ke_require_value(is_array($style),'Nieprawidłowy styl tekstu.');ke_number($style['fontSize']??null,4,72);ke_require_value(in_array($style['align']??null,['left','center','right'],true),'Wybierz wyrównanie do lewej, środka lub prawej.');$family=$style['fontFamily']??'libertine';ke_require_value(in_array($family,['libertine','immortal'],true),'Nieznana czcionka.');$next['textStyle']=['fontSize'=>$style['fontSize'],'align'=>$style['align'],'fontFamily'=>$family];if(isset($style['lineHeight'])){ke_number($style['lineHeight'],4,144);$next['textStyle']['lineHeight']=$style['lineHeight'];}if(isset($style['colourId'])){global $wpdb;$colour=ke_canonical_colour(ke_uuid($style['colourId']));ke_require_value((bool)$wpdb->get_var($wpdb->prepare('SELECT id FROM '.ke_table('colours').' WHERE uuid=%s AND archived_at IS NULL',$colour)),'Wybierz kolor z zapisanej palety.');$next['textStyle']['colourId']=$colour;}}
            }
            if($kind==='languages'&&isset($c['textExclusion'])){
                $exclusion=$c['textExclusion'];ke_require_value(is_array($exclusion),'Nieprawidłowy obszar nagłówka.');$next['textExclusion']=[];
                foreach(['x','y','width','height'] as $key){ke_number($exclusion[$key]??null,in_array($key,['width','height'],true)?.1:0,2000);$next['textExclusion'][$key]=$exclusion[$key];}
            }
            if(in_array($kind,['aspects','languages'],true)) {
                global $wpdb;
                $items=$c['aspectItems']??[];
                ke_require_value(is_array($items)&&array_is_list($items)&&count($items)<=200,'Obszar aspektów może zawierać do 200 pozycji podglądu.');
                $next['aspectItems']=[];
                foreach($items as $item){
                    ke_require_value(is_array($item),'Nieprawidłowy aspekt.');
                    $field=ke_sheet_key($item['fieldId']??null);ke_require_value(!isset($fieldIds[$field]),'Powtórzone ID pola.');$fieldIds[$field]=true;
                    $record=$item['recordId']??null;ke_require_value(is_int($record)&&$record>0,'Nieprawidłowy aspekt źródłowy.');
                    ke_require_value((bool)$wpdb->get_var($wpdb->prepare('SELECT id FROM '.ke_table($kind==='languages'?'world_languages':'faction_aspects').' WHERE id=%d AND active=1',$record)),'Aspekt nie istnieje w bazie.');
                    $text=$item['text']??null;ke_require_value(is_string($text)&&trim($text)!==''&&mb_strlen($text)<=2000,'Podaj nazwę aspektu (do 2000 znaków).');
                    $next['aspectItems'][]=['fieldId'=>$field,'recordId'=>$record,'text'=>trim($text)];
                }
                $style=$c['aspectStyle']??null;ke_require_value(is_array($style),'Brak typografii aspektów.');$next['aspectStyle']=[];
                foreach(['fontSize'=>[4,72],'lineHeight'=>[4,144],'checkboxSize'=>[2,32],'gap'=>[0,40]] as $key=>$range){$value=$style[$key]??null;ke_number($value,$range[0],$range[1]);$next['aspectStyle'][$key]=$value;}
            }
            if(in_array($kind,['aspect','language'],true)) {
                $record=$c['recordId']??null;
                if($record!==null){global $wpdb;ke_require_value(is_int($record)&&$record>0,'Nieprawidłowy rekord.');$table=ke_table($kind==='aspect'?'faction_aspects':'world_languages');ke_require_value((bool)$wpdb->get_var($wpdb->prepare("SELECT id FROM $table WHERE id=%d AND active=1",$record)),'Rekord nie istnieje w bazie.');}
                $next['recordId']=$record;
            }
            if(in_array($kind,['talent','darkGift'],true))ke_require_value(abs($next['width']-185.67)<.001&&abs($next['height']-101.76)<.001,'Miejsce na talent zachowuje oryginalny rozmiar.');
        }
        $components[]=$next;
    }
    $talentColour=[];if(isset($d['talentColourId'])){global $wpdb;$colour=ke_canonical_colour(ke_uuid($d['talentColourId']));ke_require_value((bool)$wpdb->get_var($wpdb->prepare('SELECT id FROM '.ke_table('colours').' WHERE uuid=%s AND archived_at IS NULL',$colour)),'Wybierz kolor talentów z zapisanej palety.');$talentColour=['talentColourId'=>$colour];}
    return $talentColour+['schemaVersion'=>4,'kind'=>'sheet-template','name'=>trim($name),'page'=>'A4','layers'=>$layers,'components'=>$components]+(array_key_exists('variants',$d)?['variants'=>$cleanVariants]:[]);
}
function ke_sheet_item($row) {
    $d=ke_validate_sheet(json_decode($row['document'],true));$images=[];
    foreach ($d['components'] as $component) if($component['kind']==='image'&&!isset($images[$component['imageId']])) $images[$component['imageId']]=ke_sheet_background($component['imageId']);
    return ['id'=>$row['uuid'],'revision'=>(int)$row['lock_version'],'template'=>$d,'images'=>(object)$images,'updatedAt'=>$row['updated_at'].'Z'];
}
function ke_sheet_read($id) {
    return ke_card_read_cached('sheet:'.$id,fn()=>ke_sheet_read_uncached($id));
}
function ke_sheet_read_uncached($id) {
    global $wpdb; ke_uuid($id);
    $row=$wpdb->get_row($wpdb->prepare('SELECT t.*,v.document FROM '.ke_table('templates').' t JOIN '.ke_table('template_versions')." v ON v.id=t.current_version_id AND v.template_id=t.id WHERE t.uuid=%s AND t.kind='sheet_template' AND t.archived_at IS NULL",$id),ARRAY_A);
    if (!$row) throw new KE_Request_Error('Nie znaleziono szablonu.',404);
    return ke_sheet_item($row);
}
function ke_sheet_list($r) {
    global $wpdb; $page=max(1,(int)$r->get_param('page'));
    $rows=$wpdb->get_results($wpdb->prepare('SELECT t.*,v.document FROM '.ke_table('templates').' t JOIN '.ke_table('template_versions')." v ON v.id=t.current_version_id AND v.template_id=t.id WHERE t.kind='sheet_template' AND t.archived_at IS NULL ORDER BY t.updated_at DESC,t.id DESC LIMIT 51 OFFSET %d",($page-1)*50),ARRAY_A);
    return ['items'=>array_map('ke_sheet_item',array_slice($rows,0,50)),'hasMore'=>count($rows)>50];
}
function ke_sheet_save($id,$document,$revision) {
    global $wpdb; ke_uuid($id);
    ke_require_value(is_int($revision) && $revision>=0, 'Nieprawidłowa rewizja.');
    $d=ke_validate_sheet($document);
    ke_db_query('START TRANSACTION');
    // Serialise creation as well as updates, including two first saves of the same UUID.
    $wpdb->get_var('SELECT id FROM '.ke_table('catalogue_state').' WHERE id=1 FOR UPDATE');
    $row=$wpdb->get_row($wpdb->prepare('SELECT * FROM '.ke_table('templates').' WHERE uuid=%s FOR UPDATE',$id),ARRAY_A);
    if ($row && ($row['kind']!=='sheet_template' || $row['archived_at'])) throw new KE_Request_Error('Ten rekord nie jest szablonem karty.',409);
    if (($row?(int)$row['lock_version']:0)!==$revision) throw new KE_Request_Error('Szablon zmieniono w innym oknie. Wczytaj go ponownie przed dalszą edycją.',409);
    $now=current_time('mysql',true); $actor=get_current_user_id(); $next=$revision+1;
    if (!$row) {
        ke_db_write('insert','templates',['uuid'=>$id,'kind'=>'sheet_template','name'=>$d['name'],'created_at'=>$now,'updated_at'=>$now,'created_by'=>$actor,'updated_by'=>$actor,'lock_version'=>$next]);
        $templateId=(int)$wpdb->insert_id;
    } else $templateId=(int)$row['id'];
    ke_db_write('insert','template_versions',['template_id'=>$templateId,'version_no'=>$next,'schema_version'=>4,'document'=>wp_json_encode($d,JSON_UNESCAPED_UNICODE),'created_at'=>$now,'created_by'=>$actor]);
    $versionId=(int)$wpdb->insert_id;
    ke_db_write('update','templates',['name'=>$d['name'],'current_version_id'=>$versionId,'lock_version'=>$next,'updated_at'=>$now,'updated_by'=>$actor],['id'=>$templateId]);
    $result=ke_sheet_read($id); ke_db_query('COMMIT'); return $result;
}
function ke_sheet_upload($r) {
    $files=$r->get_file_params();
    return ke_sheet_store_file($files['background']??null);
}
add_action('rest_api_init',function () {
    foreach ([['/sheet-templates','GET'],['/sheet-templates/(?P<uuid>[a-f0-9-]{36})','GET'],['/sheet-templates/(?P<uuid>[a-f0-9-]{36})','PUT']] as [$path,$method]) {
        register_rest_route('klanarchia-editor/v1',$path,['methods'=>$method,'permission_callback'=>$method==='PUT'?'ke_can_manage_sheet_templates':'ke_can_access','callback'=>function($r) use($method) {
            return ke_api_run(function($r) use($method) {
                if($method==='PUT') {$b=$r->get_json_params(); return ke_sheet_save($r['uuid'],$b['template']??null,$b['revision']??null);}
                return isset($r['uuid'])?ke_sheet_read($r['uuid']):ke_sheet_list($r);
            },$r);
        }]);
    }
    register_rest_route('klanarchia-editor/v1','/sheet-backgrounds',['methods'=>'POST','permission_callback'=>'ke_can_manage_templates','callback'=>fn($r)=>ke_api_run('ke_sheet_upload',$r)]);
});
