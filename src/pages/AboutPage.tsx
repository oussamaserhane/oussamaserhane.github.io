import { PageHeader } from '../components/common/PageHeader';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { AboutSection } from '../components/about/AboutSection';
export default function AboutPage(){ return <><PageHeader eyebrow="Profile" title="About" description="Academic background, current research interests, technical experience, and the path connecting networking research with AI, robotics, and innovation."/><SectionWrapper><AboutSection/></SectionWrapper></>; }
