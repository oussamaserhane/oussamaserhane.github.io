import { PageHeader } from '../components/common/PageHeader';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { CVSection } from '../components/cv/CVSection';
export default function CVPage(){ return <><PageHeader eyebrow="Curriculum Vitae" title="CV" description="Preview or download the current academic resume used to populate this portfolio."/><SectionWrapper><CVSection/></SectionWrapper></>; }
