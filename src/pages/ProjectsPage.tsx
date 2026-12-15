import { PageHeader } from '../components/common/PageHeader';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { ProjectsGrid } from '../components/projects/ProjectsGrid';
export default function ProjectsPage(){ return <><PageHeader eyebrow="Innovation" title="Projects" description="Research prototypes, software systems, robotics, immersive web work, and applied innovation."/><SectionWrapper><ProjectsGrid/></SectionWrapper></>; }
