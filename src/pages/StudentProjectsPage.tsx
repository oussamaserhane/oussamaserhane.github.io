import { PageHeader } from '../components/common/PageHeader';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { StudentProjectCard } from '../components/student-projects/StudentProjectCard';
import { getVisibleStudentProjects } from '../lib/studentProjects';

export default function StudentProjectsPage(){
  const projects=getVisibleStudentProjects();
  return <>
    <PageHeader eyebrow="Supervision" title="Student Projects" description="Student research, engineering prototypes and supervised innovation projects."/>
    <SectionWrapper>
      {projects.length?<div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{projects.map(project=><StudentProjectCard key={project.slug} project={project}/>)}</div>:<div className="rounded-2xl border border-dashed border-slate-200 p-8 text-slate-500">No projects published.</div>}
    </SectionWrapper>
  </>;
}
