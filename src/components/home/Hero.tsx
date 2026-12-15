import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import site from '../../data/site.json';
import type { SiteData } from '../../types';
import { SocialLinks } from './SocialLinks';
import { ResearchBadges } from './ResearchBadges';

export function Hero(){
  const s=site as SiteData;
  return <section className="border-b border-slate-200 bg-white">
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1fr_330px] lg:items-center">
      <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.45}}>
        <p className="text-sm font-semibold uppercase tracking-[.18em] text-orange-600">Computer Science · Research · Innovation</p>
        <h1 className="mt-4 max-w-4xl font-display text-5xl font-bold leading-[1.02] tracking-[-.035em] text-slate-950 sm:text-6xl">{s.name}</h1>
        <p className="mt-5 max-w-3xl text-xl leading-8 text-slate-700">{s.tagline}</p>
        <p className="mt-5 max-w-3xl text-base leading-8 text-slate-500">{s.intro}</p>
        <p className="mt-5 flex items-center gap-2 text-sm text-slate-500"><MapPin size={15}/>{s.location}</p>
        <div className="mt-6"><ResearchBadges/></div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/research" className="focus-ring inline-flex items-center gap-2 rounded-md bg-slate-950 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-700">Research <ArrowRight size={16}/></Link>
          <a href="/cv/Oussama_Serhane_CV.pdf" className="focus-ring inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-slate-400"><Download size={16}/>CV</a>
          <a href={`mailto:${s.email}`} className="focus-ring inline-flex items-center gap-2 rounded-md px-4 py-3 text-sm font-semibold text-orange-700 hover:bg-blue-50"><Mail size={16}/>Email</a>
        </div>
        <div className="mt-7"><SocialLinks/></div>
      </motion.div>

      <motion.div initial={{opacity:0,scale:.98}} animate={{opacity:1,scale:1}} transition={{duration:.5,delay:.08}} className="mx-auto w-full max-w-[310px] lg:mx-0 lg:justify-self-end">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-[0_20px_50px_-35px_rgba(15,23,42,.35)]">
          <img src={s.profileImage} alt="Placeholder avatar for Oussama Serhane" className="aspect-[4/5] w-full object-cover"/>
        </div>
        <p className="mt-3 text-center text-xs leading-5 text-slate-500">Placeholder avatar — replace with the final portrait later.</p>
      </motion.div>
    </div>
  </section>;
}
