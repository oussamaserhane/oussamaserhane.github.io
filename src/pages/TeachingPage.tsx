import { PageHeader } from '../components/common/PageHeader';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { TeachingSection } from '../components/teaching/TeachingSection';
export default function TeachingPage(){ return <><PageHeader eyebrow="Education" title="Teaching" description="Course introductions and downloadable lecture material, maintained directly from one folder per module."/><SectionWrapper><TeachingSection/></SectionWrapper></>; }
