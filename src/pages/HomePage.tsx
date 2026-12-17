import { ChevronRight, MapPin, CalendarDays } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import site from '../data/site.json';
import links from '../data/links.json';
import type { LinksData, SiteData } from '../types';
import { getRecentUpdates, updateFallback, type RecentUpdate } from '../lib/recentUpdates';
import './home-compact.css';

function UpdateCard({item}:{item:RecentUpdate}){
  const fallback=updateFallback(item.kind);
  return <Link className="home-recent-item" to={item.path} title={item.title}>
    <img className="home-recent-image" src={item.image} alt="" loading="lazy" decoding="async" onError={e=>{if(e.currentTarget.getAttribute('src')!==fallback)e.currentTarget.src=fallback;}}/>
    <span className="home-recent-copy"><span className="home-recent-kind">{item.kind}</span>
      <span className="home-recent-title">{item.title}</span>
      <span className="home-recent-date"><CalendarDays size={12} aria-hidden="true"/><time dateTime={item.date}>{item.dateLabel}</time></span>
    </span>
  </Link>;
}

export default function HomePage(){
  const s = site as SiteData;
  const l = links as LinksData;
  const all = getRecentUpdates(Number.MAX_SAFE_INTEGER);
  return <div className="home-shell home-compact">
    <div className="home-watermark home-watermark-a" aria-hidden="true"/>
    <div className="home-watermark home-watermark-b" aria-hidden="true"/>
    <div className="home-compact-layout">
      <aside className="home-recent" aria-labelledby="recent-heading">
        <div className="home-recent-head"><h2 id="recent-heading">Recent Updates</h2></div>
        {all.length>0?<div className="home-recent-scroll" tabIndex={0} role="region" aria-label="Published updates, newest first">
          <ol className="home-recent-list">{all.map(item=><li key={`${item.kind}:${item.title}:${item.date}:${item.path}`}><UpdateCard item={item}/></li>)}</ol>
        </div>:<p className="home-recent-empty">No recent updates.</p>}
      </aside>
      <div className="home-compact-main">
        <section className="home-intro text-center">
          <motion.p initial={{opacity:0,y:4}} animate={{opacity:1,y:0}} className="home-kicker">Academic portfolio</motion.p>
          <motion.h1 initial={{opacity:0,y:4}} animate={{opacity:1,y:0}} className="home-name">{s.name}</motion.h1>
          <motion.p initial={{opacity:0,y:4}} animate={{opacity:1,y:0}} className="home-welcome">{s.welcome}</motion.p>
          <div className="home-affiliation"><span><MapPin size={13}/>{s.location}</span><span aria-hidden="true">·</span><span>ESI-SBA · LabRI-SBA</span></div>
          <div className="home-actions">{s.homeActions.map(item=><Link key={item.path} to={item.path} className="home-action-button">{item.label}<ChevronRight size={15}/></Link>)}</div>
        </section>
        <section className="home-compact-sections" aria-label="Explore the portfolio">
          <div className="home-tile-grid">
            {s.homeTiles.map((item,index)=><motion.div key={item.path} initial={{opacity:0,y:5}} animate={{opacity:1,y:0}} transition={{delay:index*.025}}>
              <Link to={item.path} className="home-tile group">
                <div className="home-tile-visual"><img src={item.image} alt="" aria-hidden="true"/></div>
                <h2>{item.label}</h2><p>{item.subtitle}</p>
              </Link>
            </motion.div>)}
          </div>
        </section>
        <div className="home-profile-links"><span>Academic profiles</span><a href={l.googleScholar} target="_blank" rel="noreferrer">Google Scholar</a><a href={l.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={l.github} target="_blank" rel="noreferrer">GitHub</a><Link to="/cv">CV</Link><Link to="/contact">Contact</Link></div>
      </div>
    </div>
  </div>;
}
