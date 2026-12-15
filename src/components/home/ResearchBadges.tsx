import site from '../../data/site.json';
import type { SiteData } from '../../types';
export function ResearchBadges(){ return <div className="flex flex-wrap gap-2">{(site as SiteData).keywords.map(k=><span key={k} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-500">{k}</span>)}</div>; }
