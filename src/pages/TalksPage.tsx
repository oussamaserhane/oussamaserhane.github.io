import { CalendarDays, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/common/PageHeader';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { getVisibleTalks } from '../lib/talks';
export default function TalksPage(){
  const talks=getVisibleTalks();
  return <><PageHeader eyebrow="Academic activities" title="Talks & training" description="Talks, technical presentations and training sessions on artificial intelligence, robotics and engineering."/><SectionWrapper>
    {talks.length===0?<p className="text-sm text-slate-500">No talks published.</p>:<div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{talks.map(t=><Link key={t.slug} to={`/talks/${t.slug}`} className="focus-ring group block h-full rounded-xl border border-slate-200 bg-white overflow-hidden hover:shadow-lg">
      {t.cover&&<img src={t.cover} alt="" loading="lazy" className="aspect-video w-full object-cover border-b border-slate-200"/>}
      <div className="p-6"><p className="text-xs font-semibold uppercase tracking-wider text-orange-700">{t.category}{import.meta.env.DEV&&t.status==='draft'?' · Draft':''}</p><h2 className="mt-2 font-display text-xl font-bold text-slate-950">{t.title}</h2><p className="mt-3 text-sm font-medium text-slate-700">{t.event}</p>
      {t.date&&<p className="mt-2 flex items-center gap-2 text-xs text-slate-500"><CalendarDays size={15}/>{t.date}</p>}{t.location&&<p className="mt-2 flex items-center gap-2 text-xs text-slate-500"><MapPin size={15}/>{t.location}</p>}
      <p className="mt-4 text-sm leading-6 text-slate-600">{t.excerpt}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-orange-700">View talk <ArrowRight size={14}/></span></div></Link>)}</div>}
  </SectionWrapper></>;
}
