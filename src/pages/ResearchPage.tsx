import { PageHeader } from '../components/common/PageHeader';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { ResearchThemes } from '../components/research/ResearchThemes';
export default function ResearchPage(){ return <><PageHeader eyebrow="Research" title="Research themes" description="A structured view of active research directions and peer-reviewed work, organized around problems, methods, results, publications, and future artifacts."/><SectionWrapper><ResearchThemes/></SectionWrapper></>; }
