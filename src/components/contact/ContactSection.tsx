import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Building2, Github, GraduationCap, Linkedin, MapPin, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import contact from '../../data/contact.json';
import links from '../../data/links.json';
import type { LinksData } from '../../types';
import { isRealLink } from '../../lib/utils';
import { contactEndpoint } from '../../lib/portfolioServices';
import { Card } from '../ui/Card';
import '../../pages/portfolio-services.css';
export function ContactSection(){
  const l=links as LinksData;
  const external=[['LinkedIn',l.linkedin,Linkedin],['GitHub',l.github,Github],['Google Scholar',l.googleScholar,GraduationCap],['ORCID',l.orcid,null],['Faculty Profile',l.facultyProfile,Building2],['ESI-SBA',l.esiSba,Building2],['Fablab',l.fablab,null]] as const;
  const [state,setState]=useState<'idle'|'sending'|'sent'|'error'>('idle');
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault(); if(!contactEndpoint||state==='sending')return;
    const form=e.currentTarget; const data=new FormData(form);
    setState('sending');
    try{const response=await fetch(contactEndpoint,{method:'POST',body:data,headers:{Accept:'application/json'},signal:AbortSignal.timeout(20000)});if(!response.ok)throw new Error('Submission failed');form.reset();setState('sent');}catch{setState('error');}
  }
  return <div className="services-contact-grid">
    <Card className="p-7"><h3 className="font-display text-2xl font-bold text-slate-950">{contact.heading}</h3><p className="mt-3 text-sm leading-7 text-slate-500">{contact.intro}</p>
      <form className="services-form" onSubmit={submit}>
        <label>Name<input name="name" required maxLength={120} autoComplete="name" placeholder="Your name"/></label>
        <label>Email<input type="email" name="email" required maxLength={254} autoComplete="email" placeholder="Your email address"/></label>
        <label>Subject<input name="subject" required maxLength={180} placeholder="Topic of your inquiry"/></label>
        <label>Message<textarea name="message" required minLength={5} maxLength={5000} rows={6} placeholder="Write your message…"/></label>
        <label className="services-honeypot" aria-hidden="true">Leave blank<input name="_gotcha" tabIndex={-1} autoComplete="off"/></label>
        <p className="services-muted">Your message and contact details are sent through Formspree to respond to your inquiry. <Link to="/privacy">Privacy information</Link>.</p>
        <button className="services-primary" type="submit" disabled={!contactEndpoint||state==='sending'}><Send size={16}/>{state==='sending'?'Sending…':'Send message'}</button>
        <div role="status" aria-live="polite" className="services-status">{!contactEndpoint?'The contact form is not available yet. You can use the academic profiles below.':state==='sent'?'Your message was submitted. Thank you.':state==='error'?'The message could not be submitted. Please try again.':''}</div>
      </form>
    </Card>
    <Card className="p-7"><h3 className="font-display text-xl font-bold text-slate-950">Profiles & institutions</h3><p className="mt-2 text-sm text-slate-500">Academic identities, code profile, institutional pages, and innovation spaces.</p><p className="mt-5 flex items-center gap-2 text-sm text-slate-700"><MapPin size={16}/>{contact.location}</p><div className="mt-5 grid gap-2 sm:grid-cols-2">{external.map(([label,url,Icon])=>isRealLink(url)?<a key={label} href={url} target="_blank" rel="noreferrer" className="focus-ring group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 hover:border-orange-300 hover:text-orange-700"><span className="flex items-center gap-2">{Icon&&<Icon size={15}/>} {label}</span><ArrowUpRight size={13} className="text-slate-500 group-hover:text-orange-600"/></a>:null)}</div></Card>
  </div>;
}
