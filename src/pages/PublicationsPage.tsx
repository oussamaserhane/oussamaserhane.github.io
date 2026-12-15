import { PageHeader } from '../components/common/PageHeader';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { PublicationsList } from '../components/publications/PublicationsList';
export default function PublicationsPage(){ return <><PageHeader eyebrow="Scholarship" title="Publications" description="Selected journal and conference publications."/><SectionWrapper><PublicationsList/></SectionWrapper></>; }
