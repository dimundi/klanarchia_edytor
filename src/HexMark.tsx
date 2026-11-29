import { graphicSource } from './graphic-variants';
import { TalentTemplate } from './talent-template-model';
import TintedGraphic from './TintedGraphic';
export default function HexMark({template,colour}:{template:TalentTemplate;colour:string}) {
 const box=template.elements.hexMark;
 return <g data-hex-mark="true" visibility={box.visible?undefined:'hidden'}><TintedGraphic source={graphicSource(template,'hexMark')} colour={colour} box={box} /></g>;
}