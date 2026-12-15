import { Building2, ExternalLink, Github, GraduationCap, Linkedin } from 'lucide-react';
import links from '../../data/links.json';
import type { LinksData } from '../../types';
import { isRealLink } from '../../lib/utils';

export function SocialLinks(){
  const l=links as LinksData;
  const items=[['LinkedIn',l.linkedin,Linkedin],['Google Scholar',l.googleScholar,GraduationCap],['ORCID',l.orcid,ExternalLink],['GitHub',l.github,Github],['Faculty Profile',l.facultyProfile,Building2]] as const;
  return <div className="flex flex-wrap gap-x-5 gap-y-2">{items.map(([label,url,Icon])=>isRealLink(url)?<a key={label} href={url} target="_blank" rel="noreferrer" className="focus-ring inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 underline decoration-slate-300 underline-offset-4 transition hover:text-orange-700 hover:decoration-orange-300"><Icon size={14}/>{label}</a>:null)}</div>;
}
