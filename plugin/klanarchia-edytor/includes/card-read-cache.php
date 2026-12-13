<?php
if(!defined('ABSPATH'))exit;

// Reuse dependencies only while building one read response. Never retain this
// cache across requests or writes: edits must immediately invalidate PDF status.
function ke_card_read_scope($callback){
    if(isset($GLOBALS['ke_card_read_cache']))return $callback();
    $GLOBALS['ke_card_read_cache']=[];
    try{return $callback();}finally{unset($GLOBALS['ke_card_read_cache']);}
}
function ke_card_read_cached($key,$callback){
    if(!isset($GLOBALS['ke_card_read_cache']))return $callback();
    if(!array_key_exists($key,$GLOBALS['ke_card_read_cache']))$GLOBALS['ke_card_read_cache'][$key]=$callback();
    return $GLOBALS['ke_card_read_cache'][$key];
}
