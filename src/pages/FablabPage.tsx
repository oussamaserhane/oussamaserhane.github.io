import { PageHeader } from '../components/common/PageHeader';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { FablabSection } from '../components/fablab/FablabSection';
export default function FablabPage(){ return <><PageHeader eyebrow="Making" title="Fablab" description="Hands-on prototyping, robotics, UAVs, student builds, and experimental project work connected to the ESI-SBA Fablab."/><SectionWrapper><FablabSection/></SectionWrapper></>; }
