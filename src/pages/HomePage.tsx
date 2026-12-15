import { ArrowRight, BookOpen, ChevronRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import site from '../data/site.json';
import links from '../data/links.json';
import type { LinksData, SiteData } from '../types';

export default function HomePage(){
  const s = site as SiteData;
  const l = links as LinksData;

  return <div className="home-shell">
    <div className="home-watermark home-watermark-a" aria-hidden="true"/>
    <div className="home-watermark home-watermark-b" aria-hidden="true"/>

    <section className="home-intro mx-auto max-w-6xl px-5 pb-3 pt-10 text-center md:px-8 md:pt-12">
      <motion.p initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} className="home-kicker">Academic portfolio</motion.p>
      <motion.h1 initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:.05}} className="home-name">{s.name}</motion.h1>
      <motion.p initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:.1}} className="home-welcome">{s.welcome}</motion.p>
      <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:.14}} className="home-affiliation">
        <span><MapPin size={14}/>{s.location}</span>
        <span className="hidden sm:inline">·</span>
        <span>ESI-SBA · LabRI-SBA</span>
      </motion.div>

      <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:.18}} className="home-actions">
        {s.homeActions.map((item)=><Link key={item.path} to={item.path} className="home-action-button">{item.label}<ChevronRight size={16}/></Link>)}
      </motion.div>
    </section>

    <section className="mx-auto max-w-6xl px-5 pb-12 pt-4 md:px-8 md:pb-14">
      <div className="home-tile-grid">
        {s.homeTiles.map((item,index)=><motion.div key={item.path} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.18+index*.04}}>
          <Link to={item.path} className="home-tile group">
            <div className="home-tile-visual"><img src={item.image} alt="" aria-hidden="true"/></div>
            <h2>{item.label}</h2>
            <p>{item.subtitle}</p>
            <span className="home-tile-link">Explore <ArrowRight size={14}/></span>
          </Link>
        </motion.div>)}
      </div>

      <div className="home-profile-links">
        <span>Academic profiles</span>
        <a href={l.googleScholar} target="_blank" rel="noreferrer">Google Scholar</a>
        <a href={l.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={l.github} target="_blank" rel="noreferrer">GitHub</a>
        <Link to="/cv">CV</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/blog" className="inline-flex items-center gap-1"><BookOpen size={13}/>Blog</Link>
      </div>
    </section>
  </div>;
}
