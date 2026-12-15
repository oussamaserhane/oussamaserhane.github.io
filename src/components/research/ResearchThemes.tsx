import researchJson from '../../data/research.json';
import type { ResearchTheme } from '../../types';
import { ResearchCard } from './ResearchCard';
export function ResearchThemes({limit}:{limit?:number}){ const all=researchJson as ResearchTheme[]; const data=limit?all.slice(0,limit):all; return <div className="grid gap-5 lg:grid-cols-2">{data.map((t,i)=><ResearchCard key={t.theme} theme={t} index={i}/>)}</div>; }
