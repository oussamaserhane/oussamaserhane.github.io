import { Award, MapPin } from 'lucide-react';
import { getHonors } from '../../lib/honors';
import { Card } from '../ui/Card';

export function ActivitiesSection(){
  const honors=getHonors();
  return <div className="grid gap-4 md:grid-cols-2">
    {honors.map((item,i)=><Card key={`${item.title}-${item.year}`} className="p-6">
      <div className="flex items-start justify-between gap-4">
        <div><p className="text-xs font-bold tracking-[.18em] text-orange-600">{item.year||`0${i+1}`}</p><h3 className="mt-3 font-display text-xl font-bold text-slate-950">{item.title}</h3></div>
        <Award size={20} className="mt-1 shrink-0 text-orange-600"/>
      </div>
      {item.category&&<p className="mt-3 text-xs font-semibold uppercase tracking-[.12em] text-slate-500">{item.category}</p>}
      {item.description&&<p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>}
      {(item.organization||item.location)&&<div className="mt-4 border-t border-slate-200 pt-3 text-xs leading-5 text-slate-500">{item.organization&&<div>{item.organization}</div>}{item.location&&<div className="mt-1 inline-flex items-center gap-1"><MapPin size={12}/>{item.location}</div>}</div>}
    </Card>)}
  </div>;
}
