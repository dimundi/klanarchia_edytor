import TemplateFactionCost from './TemplateFactionCost';
import TemplateVersion from './TemplateVersion';
import FixedCardText from './FixedCardText';
import TemplateCostValue from './TemplateCostValue';
import { graphicVariants, useFieldSource } from './graphic-variants';
import { polishSpacing } from './polish-typography';
import { exampleTalent } from './example-talent';
import TemplateRestriction from './TemplateRestriction';
import TemplateCost from './TemplateCost';
import TemplateLabel from './TemplateLabel';
import HexMark from './HexMark';
import TintedGraphic from './TintedGraphic';
import TemplateFrame from './TemplateFrame';
import { Annotation, Colour } from './styles-colors-model';
import TemplateBackground from './TemplateBackground';
import { bodyTextBox, TalentTemplate, TextRole, layoutHeader } from './talent-template-model';

export type TalentPreviewContent = { title: string; flavor: string; mechanics: string; restriction: string };
export default function TemplateThumbnail({ box, template, language, colours, content, annotations = [], useCount = 3, versionCode, showVersionCode = !content, available, onAvailabilityToggle }: { available?:boolean;onAvailabilityToggle?:()=>void;box?:{x:number;y:number;width:number;height:number}; versionCode?:string;showVersionCode?:boolean; annotations?: Annotation[]; useCount?: 1 | 3; content?: TalentPreviewContent; template: TalentTemplate; language: 'pl' | 'en'; colours: Colour[] }) {
  const {hex,specialRules,play,gift,once}=graphicVariants[template.graphicVariant].assets;
  template=layoutHeader(template); if(available!==undefined)template={...template,elements:{...template.elements,hexMark:{...template.elements.hexMark,visible:available}}}; const e = template.elements, b = bodyTextBox(template,'textFlow');
  const labels = content ? [content.title ? content.title+':' : '', content.flavor, content.mechanics].map(polishSpacing) : language === 'pl' ? [exampleTalent.name+':', exampleTalent.flavor, exampleTalent.description] : ['Title:', 'Flavour text.', 'Talent rules text.'];
  const colour = (id: 'hex'|'hexMark'|'play'|'play2'|'gift'|'specialRules'|'uses'|'once') => colours.find(c => c.id === template.graphicColourIds[id])?.value || (id === 'gift' || id === 'hexMark' || id === 'play' || id === 'specialRules' ? '#000000' : '#3e5074');
  const graphic = (id: 'hex'|'play'|'play2'|'gift'|'specialRules'|'once', url: string) => e[id].visible ? <TintedGraphic source={url} box={e[id]} colour={colour(id)} /> : null;
  return <svg {...box} style={box?{width:box.width,height:box.height}:undefined} viewBox={`0 0 ${template.page.width} ${template.page.height}`} className="kt-thumbnail" overflow="visible" aria-hidden={onAvailabilityToggle?undefined:true}>
    <TemplateBackground template={template} /><TemplateFrame template={template} colour={colours.find(c => c.id === template.frameColourId)?.value || '#3e5074'} />{graphic('hex', hex)}{e.hex.visible&&<rect data-talent-availability-box="true" data-pdf-checked={available??e.hexMark.visible} x={e.hex.x} y={e.hex.y} width={e.hex.width} height={e.hex.height} fill="none" pointerEvents="none"/>}<HexMark template={template} colour={colour('hexMark')} />{onAvailabilityToggle&&e.hex.visible&&<g data-talent-availability="true" role="checkbox" aria-label={(content?.title||'Talent')+' — dostępny'} aria-checked={available??e.hexMark.visible} tabIndex={0} style={{cursor:'pointer'}} onClick={event=>{event.stopPropagation();onAvailabilityToggle();}} onKeyDown={event=>{if(event.key===' '||event.key==='Enter'){event.preventDefault();event.stopPropagation();onAvailabilityToggle();}}}><rect x={e.hex.x} y={e.hex.y} width={e.hex.width} height={e.hex.height} fill="transparent"/></g>}<TemplateCostValue template={template} colours={colours}/><TemplateCost template={template} colours={colours}/><TemplateFactionCost template={template} colours={colours}/>{graphic('play', play)}{graphic('play2', play)}{graphic('gift', gift)}{graphic('specialRules', specialRules)}<TemplateLabel template={template} language={language} colours={colours} /><TemplateLabel template={template} language={language} colours={colours} kind="exclusive" />
    {e.uses.visible ? (useCount===1?[2]:[0,1,2]).map(i => <TintedGraphic key={i} source={useFieldSource(template,i)} box={{x:e.uses.x+e.uses.width*i/3,y:e.uses.y,width:e.uses.width/3,height:e.uses.height}} colour={colour('uses')} />) : null}{graphic('once', once)}
    {b.visible&&<FixedCardText graphicVariant={template.graphicVariant} box={b} language={language} annotations={annotations} colours={colours} segments={(['title','flavor','mechanics'] as TextRole[]).filter(role=>e[role].visible).map(role=>({text:labels[['title','flavor','mechanics'].indexOf(role)]+' ',style:template.styles[role],formatted:!!content&&role==='mechanics'}))}/>}
    <TemplateRestriction template={template} language={language} colours={colours} text={content?.restriction}/><g data-export-version="true" display={showVersionCode?undefined:'none'}><TemplateVersion template={template} language={language} colours={colours} text={versionCode??(content?'':undefined)}/></g>
  </svg>;
}
