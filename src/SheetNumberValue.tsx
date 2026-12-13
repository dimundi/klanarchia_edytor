import {numberFieldLimits} from './sheet-template-model';
import type {SheetComponent} from './sheet-template-model';
import type {Colour} from './styles-colors-model';
import {ResourceValue,sheetNumberColour} from './SheetResources';
import {SheetTextValue} from './SheetText';
export default function SheetNumberValue({component:c,value,colours,max}:{component:SheetComponent;value:string;colours:Colour[];max?:number}){
 const limits=numberFieldLimits(c.kind);max=max??limits.max;if(limits.hideZero&&value==='0')value='';
 const colour=sheetNumberColour(c,colours),family=c.numberFontFamily??'handDrawn';
 const valid=/^(?:[0-9]|10)$/.test(value)&&Number(value)<=max;
 if(family!=='handDrawn')return <SheetTextValue component={{...c,textStyle:{fontFamily:family,fontSize:Math.max(4,Math.min(72,c.height*.72,c.width)),align:'center'}}} value={valid?value:''} colour={colour}/>;
 return <ResourceValue value={value} name={c.name} max={max} colour={colour}/>;
}
