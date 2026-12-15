import { ArrowUpRight, FileText, GraduationCap } from 'lucide-react';
import type { Publication } from '../../types';
import { Badge } from '../ui/Badge';
import { isRealLink } from '../../lib/utils';

export function PublicationCard({p,compact=false}:{p:Publication;compact?:boolean}){
  return <article className="border-b border-slate-200 py-6 first:pt-0 last:border-b-0 last:pb-0">
    <div className="grid gap-4 md:grid-cols-[72px_1fr_auto] md:items-start">
      <div><p className="text-lg font-bold text-slate-950">{p.year}</p></div>
      <div><p className="text-xs font-semibold uppercase tracking-[.12em] text-orange-600">{p.venue}</p><h3 className="mt-2 font-display text-xl font-bold leading-7 text-slate-950">{p.title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{p.authors.join(', ')}</p>{!compact&&<div className="mt-4 flex flex-wrap gap-2">{p.tags.map(t=><Badge key={t}>{t}</Badge>)}</div>}</div>
      <div className="flex flex-wrap gap-2 md:justify-end">{isRealLink(p.doi)&&<a href={p.doi} target="_blank" rel="noreferrer" className="focus-ring inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-orange-300 hover:text-orange-700">DOI <ArrowUpRight size={13}/></a>}{isRealLink(p.pdf)&&<a href={p.pdf} target="_blank" rel="noreferrer" className="focus-ring inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:text-orange-700"><FileText size={13}/>PDF</a>}{isRealLink(p.googleScholar)&&<a href={p.googleScholar} target="_blank" rel="noreferrer" className="focus-ring inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:text-orange-700"><GraduationCap size={13}/>Scholar</a>}</div>
    </div>
  </article>;
}
