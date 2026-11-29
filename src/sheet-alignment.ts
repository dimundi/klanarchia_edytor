export type AlignmentBox={key:string;x:number;y:number;width:number;height:number};
export type AlignmentAction='left'|'center-x'|'right'|'top'|'center-y'|'bottom'|'distribute-x'|'distribute-y'|'gap-x'|'gap-y';

export function alignBoxes(boxes:AlignmentBox[],action:AlignmentAction,gap=0,page?:{width:number;height:number}):AlignmentBox[]{
 if(boxes.length<2)return boxes;
 const horizontal=['left','center-x','right','distribute-x','gap-x'].includes(action),axis=horizontal?'x':'y',size=horizontal?'width':'height';
 if(action.startsWith('distribute')||action.startsWith('gap')){
  if(action.startsWith('distribute')&&boxes.length<3)return boxes;
  const sorted=[...boxes].sort((a,b)=>a[axis]-b[axis]||a[horizontal?'y':'x']-b[horizontal?'y':'x']);
  const first=sorted[0],last=sorted.at(-1)!;
  const spacing=action.startsWith('gap')?gap:(last[axis]+last[size]-first[axis]-sorted.reduce((sum,b)=>sum+b[size],0))/(sorted.length-1);
  let cursor=first[axis];const positions=new Map<string,number>();
  for(const box of sorted){positions.set(box.key,cursor);cursor+=box[size]+spacing;}
  return boxes.map(box=>({...box,[axis]:positions.get(box.key)!}));
 }
 const start=page?0:Math.min(...boxes.map(b=>b[axis])),end=page?page[size]:Math.max(...boxes.map(b=>b[axis]+b[size]));
 return boxes.map(box=>({...box,[axis]:action==='left'||action==='top'?start:action.startsWith('center')?(start+end-box[size])/2:end-box[size]}));
}
