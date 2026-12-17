import { Link } from 'react-router-dom';
import site from '../../data/site.json';
import links from '../../data/links.json';
import type { LinksData, SiteData } from '../../types';

export function Footer(){
  const s=site as SiteData; const l=links as LinksData;
  return <footer className="simple-footer">
    <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-7 text-sm md:flex-row md:items-center md:justify-between md:px-8">
      <p>© {new Date().getFullYear()} {s.shortName} · {s.location}</p>
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        <a href={l.googleScholar} target="_blank" rel="noreferrer">Google Scholar</a>
        <a href={l.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <Link to="/cv">CV</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/privacy">Privacy</Link>
      </div>
    </div>
  </footer>;
}
