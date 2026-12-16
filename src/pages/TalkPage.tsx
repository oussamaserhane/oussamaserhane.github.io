import { ArrowUpRight, CalendarDays, MapPin } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { MarkdownContent } from '../components/content/MarkdownContent';
import { getTalk, resolveTalkAsset } from '../lib/talks';
export default function TalkPage(){
  const {slug}=useParams();const t=getTalk(slug);
  if(!t)return <SectionWrapper><p>Talk not found. <Link to="/talks" className="text-orange-700">Back to talks</Link></p></SectionWrapper>;
  return <><Helmet><title>{t.title} | Oussama Serhane</title><meta name="description" content={t.excerpt}/></Helmet>
    <div className="mx-auto max-w-4xl px-5 pt-12 md:px-8 md:pt-16"><Link to="/talks" className="text-sm font-semibold text-orange-700">← All talks</Link><p className="mt-6 text-xs font-semibold uppercase tracking-wider text-orange-700">{t.category}</p><h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-950 md:text-5xl">{t.title}</h1><p className="mt-4 text-lg leading-8 text-slate-600">{t.excerpt}</p>
      <dl className="mt-6 grid gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-2"><div><dt className="text-xs uppercase tracking-wide text-slate-500">Event</dt><dd className="mt-1 font-semibold text-slate-900">{t.event}</dd></div>{t.date&&<div><dt className="text-xs uppercase tracking-wide text-slate-500">Date</dt><dd className="mt-1 flex items-center gap-2 text-slate-700"><CalendarDays size={16}/>{t.date}</dd></div>}{t.organizer&&<div><dt className="text-xs uppercase tracking-wide text-slate-500">Organizer</dt><dd className="mt-1 text-slate-700">{t.organizer}</dd></div>}{t.location&&<div><dt className="text-xs uppercase tracking-wide text-slate-500">Location</dt><dd className="mt-1 flex items-center gap-2 text-slate-700"><MapPin size={16}/>{t.location}</dd></div>}</dl>
      {t.cover&&<img src={t.cover} alt="" className="mt-8 w-full rounded-xl border border-slate-200 object-contain max-h-[520px]"/>}</div>
    <SectionWrapper className="max-w-4xl"><MarkdownContent content={t.content} resolveAsset={source=>resolveTalkAsset(t.assetDirectory,source)} enableYouTube/>{t.eventLink&&<a href={t.eventLink} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-orange-700">Event website <ArrowUpRight size={15}/></a>}</SectionWrapper></>;
}
