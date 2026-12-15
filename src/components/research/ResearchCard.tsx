import type { ResearchTheme } from '../../types';
import { Card } from '../ui/Card';
import { ResearchDetail } from './ResearchDetail';
export function ResearchCard({theme,index=0}:{theme:ResearchTheme;index?:number}){
  return <Card className="h-full p-0 overflow-hidden"><div className="border-b border-slate-200 bg-slate-50 p-6"><span className="text-xs font-semibold tracking-[.18em] text-orange-600">0{index+1}</span><h3 className="mt-4 font-display text-2xl font-bold text-slate-950">{theme.theme}</h3><p className="mt-3 text-sm leading-6 text-slate-500">{theme.summary}</p></div><div className="p-6">{theme.items.map((i,idx)=><details key={`${i.title}-${idx}`} className="group/item border-b border-slate-200 py-4 first:pt-0 last:border-0 last:pb-0" open={idx===0}><summary className="focus-ring flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg text-sm font-semibold text-slate-800"><span>{i.title}</span><span className="text-xs text-orange-600 transition group-open/item:rotate-45">+</span></summary><ResearchDetail item={i}/></details>)}</div></Card>;
}
