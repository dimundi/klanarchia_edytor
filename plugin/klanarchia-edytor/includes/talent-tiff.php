<?php
if(!defined('ABSPATH'))exit;
function ke_tiff_rgb_profile(){foreach(['/usr/share/color/icc/ghostscript/srgb.icc','/usr/share/color/icc/sRGB.icc'] as $path)if(is_readable($path))return $path;return null;}
function ke_tiff_cmyk_profile(){return ke_sheet_asset_directory().'/profiles/CoatedFOGRA39.icc';}
function ke_tiff_capabilities(){return ['available'=>class_exists('Imagick')&&ke_tiff_rgb_profile()!==null&&is_readable(ke_tiff_cmyk_profile()),'ppi'=>600,'profile'=>'FOGRA39'];}
function ke_tiff_encode($png){
    ke_require_value(is_readable(ke_tiff_cmyk_profile()),'Brak stałego profilu FOGRA39 na serwerze.');$profile=file_get_contents(ke_tiff_cmyk_profile());
    ke_require_value(class_exists('Imagick')&&ke_tiff_rgb_profile()!==null,'Serwer nie ma konwertera TIFF lub profilu sRGB.');
    ke_require_value(strlen($png)<=16*1024*1024&&str_starts_with($png,"\x89PNG\r\n\x1a\n"),'Nieprawidłowy obraz PNG.');
    $dimensions=getimagesizefromstring($png);ke_require_value($dimensions&&$dimensions[0]>0&&$dimensions[1]>0&&$dimensions[0]*$dimensions[1]<=6000000,'Obraz przekracza 6 milionów pikseli.');
    ke_require_value(strlen($profile)>=128&&strlen($profile)<=2*1024*1024&&substr($profile,36,4)==='acsp'&&substr($profile,16,4)==='CMYK','Nieprawidłowa konfiguracja stałego profilu FOGRA39.');
    Imagick::setResourceLimit(Imagick::RESOURCETYPE_MEMORY,256*1024*1024);
    $rgb=new Imagick();$cmyk=null;
    try{
        $rgb->readImageBlob($png);$rgb->setIteratorIndex(0);$rgb->stripImage();$rgb->setImageColorspace(Imagick::COLORSPACE_SRGB);$rgb->profileImage('icc',file_get_contents(ke_tiff_rgb_profile()));
        $cmyk=clone $rgb;$cmyk->profileImage('icc',$profile);
        ke_require_value($cmyk->getImageColorspace()===Imagick::COLORSPACE_CMYK,'Konwersja do CMYK nie powiodła się.');
        // Neutral text/graphics stay on K alone, including antialiased grey edges.
        $width=$rgb->getImageWidth();for($y=0;$y<$rgb->getImageHeight();$y++){$source=$rgb->exportImagePixels(0,$y,$width,1,'RGBA',Imagick::PIXEL_FLOAT);$target=$cmyk->exportImagePixels(0,$y,$width,1,'CMYKA',Imagick::PIXEL_FLOAT);for($x=0;$x<$width;$x++){$i=$x*4;$j=$x*5;if(abs($source[$i]-$source[$i+1])<.00001&&abs($source[$i]-$source[$i+2])<.00001){$target[$j]=0;$target[$j+1]=0;$target[$j+2]=0;$target[$j+3]=1-$source[$i];}}$cmyk->importImagePixels(0,$y,$width,1,'CMYKA',Imagick::PIXEL_FLOAT,$target);}
        $cmyk->setImageDepth(8);$cmyk->setImageUnits(Imagick::RESOLUTION_PIXELSPERINCH);$cmyk->setImageResolution(600,600);$cmyk->setImageFormat('tiff');$cmyk->setCompression(Imagick::COMPRESSION_ZIP);$cmyk->setImageCompression(Imagick::COMPRESSION_ZIP);
        $cmyk->setOption('tiff:alpha','unassociated');return $cmyk->getImageBlob();
    }finally{$rgb->clear();if($cmyk)$cmyk->clear();}
}
// PDF 1.4: lossless CMYK raster with embedded ICC and a separate soft mask.
function ke_talent_pdf_encode($png){
    $image=new Imagick();
    try{
        $image->readImageBlob(ke_tiff_encode($png));$w=$image->getImageWidth();$h=$image->getImageHeight();$colour='';$alpha='';
        for($y=0;$y<$h;$y++){
            $colour.=pack('C*',...$image->exportImagePixels(0,$y,$w,1,'CMYK',Imagick::PIXEL_CHAR));
            $alpha.=pack('C*',...$image->exportImagePixels(0,$y,$w,1,'A',Imagick::PIXEL_CHAR));
        }
        $pw=sprintf('%.6F',$w*72/600);$ph=sprintf('%.6F',$h*72/600);
        $stream=static fn($dict,$data)=>'<< '.$dict.' /Length '.strlen($data)." >>\nstream\n".$data."\nendstream";
        $objects=[
            '<< /Type /Catalog /Pages 2 0 R /OutputIntents [8 0 R] >>',
            '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
            "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 $pw $ph] /Resources << /XObject << /Talent 5 0 R >> >> /Contents 4 0 R >>",
            $stream('',"q\n$pw 0 0 $ph 0 0 cm\n/Talent Do\nQ"),
            $stream("/Type /XObject /Subtype /Image /Width $w /Height $h /BitsPerComponent 8 /ColorSpace [/ICCBased 7 0 R] /SMask 6 0 R /Filter /FlateDecode",gzcompress($colour)),
            $stream("/Type /XObject /Subtype /Image /Width $w /Height $h /BitsPerComponent 8 /ColorSpace /DeviceGray /Filter /FlateDecode",gzcompress($alpha)),
            $stream('/N 4 /Alternate /DeviceCMYK /Filter /FlateDecode',gzcompress($image->getImageProfile('icc'))),
            '<< /Type /OutputIntent /S /GTS_PDFX /OutputConditionIdentifier (FOGRA39) /DestOutputProfile 7 0 R >>',
        ];
        $pdf="%PDF-1.4\n%\xE2\xE3\xCF\xD3\n";$offsets=[0];
        foreach($objects as $i=>$object){$offsets[]=strlen($pdf);$pdf.=($i+1)." 0 obj\n".$object."\nendobj\n";}
        $xref=strlen($pdf);$pdf.="xref\n0 9\n0000000000 65535 f \n";
        foreach(array_slice($offsets,1) as $offset)$pdf.=sprintf("%010d 00000 n \n",$offset);
        return $pdf."trailer\n<< /Size 9 /Root 1 0 R >>\nstartxref\n$xref\n%%EOF\n";
    }finally{$image->clear();}
}
function ke_talent_tiff($r){
    if($r->get_method()==='GET')return ke_tiff_capabilities();
    $files=$r->get_file_params();$data=[];foreach(['image'] as $key){$f=$files[$key]??null;ke_require_value(is_array($f)&&($f['error']??1)===UPLOAD_ERR_OK&&is_uploaded_file($f['tmp_name']),'Nie udało się odebrać obrazu.');ke_require_value(filesize($f['tmp_name'])<=16*1024*1024,'Plik jest zbyt duży.');$data[$key]=file_get_contents($f['tmp_name']);}
    $code=ke_talent_code($r->get_param('code'));$bytes=ke_talent_pdf_encode($data['image']);$r->set_param('_ke_tiff_bytes',$bytes);return ['name'=>$code.'.pdf','bytes'=>strlen($bytes)];
}
add_action('rest_api_init',function(){register_rest_route('klanarchia-editor/v1','/talents/tiff',['methods'=>['GET','POST'],'permission_callback'=>'ke_can_access','callback'=>fn($r)=>ke_api_run('ke_talent_tiff',$r)]);});
add_filter('rest_pre_serve_request',function($served,$response,$request){if($served||$request->get_route()!=='/klanarchia-editor/v1/talents/tiff'||$request->get_method()!=='POST'||$response->get_status()!==200)return $served;$bytes=$request->get_param('_ke_tiff_bytes');if(!is_string($bytes))return $served;header('Content-Type: application/pdf');header('Cache-Control: no-store, private');header('Content-Length: '.strlen($bytes));echo $bytes;return true;},1000,3);
