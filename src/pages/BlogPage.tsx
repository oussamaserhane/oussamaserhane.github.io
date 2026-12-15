import { PageHeader } from '../components/common/PageHeader';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { BlogList } from '../components/blog/BlogList';
export default function BlogPage(){ return <><PageHeader eyebrow="Blog" title="Scientific notes" description="Research explainers, experimental notes, technical tutorials, and scientific commentary. Posts support equations, code, tables, figures, references, and custom text formatting."/><SectionWrapper><BlogList/></SectionWrapper></>; }
