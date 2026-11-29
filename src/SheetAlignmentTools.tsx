import type {AlignmentAction} from './sheet-alignment';

const buttons:[AlignmentAction,string][]=[['top','Wyrównaj do góry'],['bottom','Wyrównaj do dołu'],['center-y','Wyrównaj do środka w pionie'],['center-x','Wyrównaj do środka w poziomie'],['distribute-x','Równe odstępy w poziomie'],['distribute-y','Równe odstępy w pionie']];
function AlignIcon({action}:{action:AlignmentAction}){
 const shapes=action==='top'?<><path d="M3 3h18"/><rect x="5" y="6" width="5" height="14"/><rect x="14" y="6" width="5" height="9"/></>:action==='bottom'?<><path d="M3 21h18"/><rect x="5" y="4" width="5" height="14"/><rect x="14" y="9" width="5" height="9"/></>:action==='center-x'?<><path d="M12 2v20"/><rect x="4" y="5" width="16" height="5"/><rect x="7" y="14" width="10" height="5"/></>:action==='center-y'?<><path d="M2 12h20"/><rect x="5" y="4" width="5" height="16"/><rect x="14" y="7" width="5" height="10"/></>:action==='distribute-x'?<><path d="M2 4v16M22 4v16"/><rect x="5" y="7" width="3" height="10"/><rect x="10.5" y="5" width="3" height="14"/><rect x="16" y="7" width="3" height="10"/></>:<><path d="M4 2h16M4 22h16"/><rect x="7" y="5" width="10" height="3"/><rect x="5" y="10.5" width="14" height="3"/><rect x="7" y="16" width="10" height="3"/></>;
 return <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">{shapes}</svg>;
}
export default function SheetAlignmentTools({count,disabled,onApply}:{count:number;disabled:boolean;onApply:(action:AlignmentAction)=>void}){
 return <div className="ks-alignment-icons" role="group" aria-label="Wyrównywanie elementów">{buttons.map(([action,label])=><button key={action} aria-label={label} title={label} disabled={disabled||count<(action.startsWith('distribute')?3:2)} onClick={()=>onApply(action)}><AlignIcon action={action}/></button>)}</div>;
}
