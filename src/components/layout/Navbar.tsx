import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import site from '../../data/site.json';
import type { SiteData } from '../../types';

const data = site as SiteData;
const navClass = ({isActive}:{isActive:boolean}) => `site-nav-link ${isActive?'site-nav-link-active':''}`;

export function Navbar(){
  const [open,setOpen]=useState(false);
  return <header className="site-header">
    <nav className="site-nav mx-auto max-w-7xl px-4 md:px-7" aria-label="Primary navigation">
      <Link to="/" onClick={()=>setOpen(false)} className="site-brand" aria-label="Oussama Serhane home">
        {data.profileImage?<img src={data.profileImage} alt={data.shortName}/>:<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-xs font-bold text-slate-700" aria-hidden="true">OS</span>}
        <span><strong>{data.shortName}</strong><small>Research · Teaching · Innovation</small></span>
      </Link>

      <div className="hidden items-center gap-5 xl:gap-7 lg:flex">
        {data.navigation.map(item=><NavLink key={item.path} to={item.path} className={navClass}>{item.label}</NavLink>)}
      </div>

      <button className="site-menu-button lg:hidden" onClick={()=>setOpen(v=>!v)} aria-label="Toggle menu" aria-expanded={open}>{open?<X size={22}/>:<Menu size={22}/>}</button>
      {open&&<div className="site-mobile-menu lg:hidden">
        {data.navigation.map(n=><NavLink key={`${n.path}-${n.label}`} to={n.path} onClick={()=>setOpen(false)}>{n.label}</NavLink>)}
        <div className="site-mobile-menu-divider"/>
        {data.secondaryNavigation.map(n=><NavLink key={`${n.path}-${n.label}`} to={n.path} onClick={()=>setOpen(false)}>{n.label}</NavLink>)}
      </div>}
    </nav>
  </header>;
}
