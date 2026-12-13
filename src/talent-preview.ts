import type { TalentSettings } from './talent-api';
import type { TalentPreviewContent } from './TemplateThumbnail';
import type { TalentTemplate, ElementId } from './talent-template-model';
export function talentPreviewTemplate(source:TalentTemplate,settings:Pick<TalentSettings,'factions'|'factionCost'|'flags'|'cost'|'usage'|'letterSpacing'|'lineHeight'>,content:TalentPreviewContent,decorationColourId?:string):TalentTemplate{
 const preview=structuredClone(source);
 if(decorationColourId){preview.frameColourId=decorationColourId;preview.graphicColourIds.hex=decorationColourId;}
 for(const role of ['title','flavor','mechanics'] as const)if(settings.letterSpacing[role]!==null)preview.styles[role].letterSpacing=settings.letterSpacing[role]!;
 for(const role of ['flavor','mechanics'] as const)if(settings.lineHeight[role]!==null)preview.styles[role].lineHeight=settings.lineHeight[role]!;
 preview.costValue=settings.cost;
 preview.elements.play2.visible=!!settings.flags.play2;
 preview.factionSymbols=settings.factions??(settings.factionCost?[settings.factionCost.faction]:[]);
 preview.elements.factionSymbol.visible=preview.factionSymbols.length>0;
 preview.elements.factionCostAmount.visible=!!settings.factionCost;
 preview.elements.factionCost.visible=!!settings.factionCost;
 if(settings.factionCost)preview.factionCost=settings.factionCost;
 for(const [id,visible]of Object.entries(settings.flags))preview.elements[id as ElementId].visible=visible;
 preview.elements.exclusive.visible=!!settings.flags.exclusive;
 preview.elements.costAmount.visible=settings.flags.cost;
 preview.elements.uses.visible=settings.usage==='mission-one'||settings.usage==='mission-three';
 preview.elements.once.visible=settings.usage==='once';
 preview.elements.restriction.visible=!!content.restriction.trim();
 return preview;
}
