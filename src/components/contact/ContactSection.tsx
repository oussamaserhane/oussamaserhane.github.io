import { ArrowUpRight, Building2, Github, GraduationCap, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import contact from '../../data/contact.json';
import links from '../../data/links.json';
import type { LinksData } from '../../types';
import { isRealLink } from '../../lib/utils';
import { Card } from '../ui/Card';
export function ContactSection(){
  const l=links as LinksData;
  const external=[['LinkedIn',l.linkedin,Linkedin],['GitHub',l.github,Github],['Google Scholar',l.googleScholar,GraduationCap],['ORCID',l.orcid,null],['Faculty Profile',l.facultyProfile,Building2],['ESI-SBA',l.esiSba,Building2],['Fablab',l.fablab,null]] as const;
  return <div className="grid gap-5 md:grid-cols-[.9fr_1.1fr]">
    <Card className="p-7"><h3 className="font-display text-2xl font-bold text-slate-950">{contact.heading}</h3><p className="mt-3 text-sm leading-7 text-slate-500">{contact.intro}</p><div className="mt-7 space-y-4 text-sm"><a href={`mailto:${contact.email}`} className="focus-ring flex items-center gap-3 text-slate-800 hover:text-orange-700"><span className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-slate-50"><Mail size={16} className="text-orange-600"/></span>{contact.email}</a><a href={`tel:${contact.phone.replace(/\s/g,'')}`} className="focus-ring flex items-center gap-3 text-slate-800"><span className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-slate-50"><Phone size={16} className="text-orange-600"/></span>{contact.phone}</a><p className="flex items-center gap-3 text-slate-800"><span className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-slate-50"><MapPin size={16} className="text-orange-600"/></span>{contact.location}</p></div></Card>
    <Card className="p-7"><h3 className="font-display text-xl font-bold text-slate-950">Profiles & institutions</h3><p className="mt-2 text-sm text-slate-500">Academic identities, code profile, institutional pages, and innovation spaces.</p><div className="mt-5 grid gap-2 sm:grid-cols-2">{external.map(([label,url,Icon])=>isRealLink(url)?<a key={label} href={url} target="_blank" rel="noreferrer" className="focus-ring group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 hover:border-orange-300 hover:text-orange-700"><span className="flex items-center gap-2">{Icon&&<Icon size={15}/>} {label}</span><ArrowUpRight size={13} className="text-slate-500 group-hover:text-orange-600"/></a>:null)}</div></Card>
  </div>;
}
