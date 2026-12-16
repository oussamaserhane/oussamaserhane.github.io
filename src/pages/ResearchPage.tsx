import about from '../data/about.json';
import { PageHeader } from '../components/common/PageHeader';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { ResearchThemes } from '../components/research/ResearchThemes';
export default function ResearchPage(){ return <><PageHeader eyebrow="Research" title="Research themes" description="A structured view of active research directions and peer-reviewed work, organized around problems, methods, results, and publications."/><SectionWrapper><div id="research-current-interests" className="mb-8 rounded-xl border border-slate-200 bg-white p-6"><h2 className="font-display text-xl font-bold text-slate-950">Current research focus</h2><p className="mt-3 leading-7 text-slate-600">{about.researchFocus}</p></div><ResearchThemes/></SectionWrapper></>; }
