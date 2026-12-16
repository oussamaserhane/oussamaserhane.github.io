import { BookOpen, BriefcaseBusiness, Languages, Microscope } from 'lucide-react';
import aboutJson from '../../data/about.json';
import type { AboutData } from '../../types';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { Timeline } from './Timeline';

export function AboutSection(){
  const a=aboutJson as AboutData;
  return <div className="space-y-8">
    <div className="grid gap-6 lg:grid-cols-[1.2fr_.8fr]">
      <Card className="p-7 md:p-8">
        <p className="text-xs font-bold uppercase tracking-[.22em] text-orange-600">Profile</p>
        <p className="mt-4 text-base leading-8 text-slate-700 md:text-lg">{a.summary}</p>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4"><BriefcaseBusiness size={18} className="text-orange-600"/><p className="mt-3 text-xs uppercase tracking-[.18em] text-slate-500">Current position</p><p className="mt-2 text-sm leading-6 text-slate-800">{a.position}</p></div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4"><Microscope size={18} className="text-orange-600"/><p className="mt-3 text-xs uppercase tracking-[.18em] text-slate-500">Research group</p><p className="mt-2 text-sm leading-6 text-slate-800">{a.researchGroup}</p></div>
        </div>
      </Card>
      <Card className="p-7 md:p-8"><div className="flex items-center gap-2"><BookOpen size={18} className="text-orange-600"/><h3 className="font-display text-xl font-bold text-slate-950">Education</h3></div><div className="mt-6"><Timeline items={a.education}/></div></Card>
    </div>

    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="p-7"><h3 className="font-display text-xl font-bold text-slate-950">Research interests</h3><p className="mt-2 text-sm text-slate-500">Current and established areas of research.</p><div className="mt-5 flex flex-wrap gap-2">{a.researchInterests.map(s=><Badge key={s} className="text-slate-700">{s}</Badge>)}</div></Card>
      <Card className="p-7"><h3 className="font-display text-xl font-bold text-slate-950">Technical profile</h3><p className="mt-2 text-sm text-slate-500">Programming, systems, AI, and optimization experience.</p><div className="mt-5 flex flex-wrap gap-2">{a.skills.map(s=><Badge key={s}>{s}</Badge>)}</div></Card>
    </div>

    {!!a.training?.length&&<Card className="p-7"><h3 className="font-display text-xl font-bold text-slate-950">International training & professional development</h3><div className="mt-5 grid gap-5 md:grid-cols-2">{a.training.map(t=><article key={t.title} className="rounded-xl border border-slate-200 p-5"><p className="text-xs font-semibold uppercase tracking-wider text-orange-700">{t.period} · {t.location}</p><h4 className="mt-2 font-semibold text-slate-950">{t.title}</h4><p className="mt-2 text-sm leading-6 text-slate-600">{t.description}</p></article>)}</div></Card>}
    <div className="grid gap-6 lg:grid-cols-[1fr_.45fr]">
      <div className="grid gap-5">{a.experience.map(e=><Card key={e.title} className="p-6"><div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="font-display text-xl font-bold text-slate-950">{e.title}</h3><span className="text-xs uppercase tracking-[.18em] text-orange-600">{e.period}</span></div><ul className="mt-4 grid gap-2 text-sm leading-6 text-slate-500">{e.details.map(d=><li key={d} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-600"/><span>{d}</span></li>)}</ul></Card>)}</div>
      <Card className="p-6"><div className="flex items-center gap-2"><Languages size={18} className="text-orange-600"/><h3 className="font-display text-xl font-bold text-slate-950">Languages</h3></div><div className="mt-5 space-y-4">{a.languages.map(l=><div key={l.name}><p className="font-semibold text-slate-800">{l.name}</p><p className="mt-1 text-sm text-slate-500">{l.level}</p></div>)}</div><div className="mt-7 border-t border-slate-200 pt-5"><p className="text-xs uppercase tracking-[.18em] text-slate-500">Outside work</p><p className="mt-2 text-sm text-slate-500">{a.hobbies.join(' · ')}</p></div></Card>
    </div>
  </div>;
}
