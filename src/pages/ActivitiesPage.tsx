import { PageHeader } from '../components/common/PageHeader';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { ActivitiesSection } from '../components/activities/ActivitiesSection';

export default function ActivitiesPage(){
  return <><PageHeader eyebrow="Academic profile" title="Honors & Awards" description="Awards and recognitions maintained from a single Markdown file for quick editing."/><SectionWrapper><ActivitiesSection/></SectionWrapper></>;
}
