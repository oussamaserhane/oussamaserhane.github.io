import { ArrowUpRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Badge } from '../components/ui/Badge';
import { MarkdownContent } from '../components/content/MarkdownContent';
import { YouTubeEmbed } from '../components/content/YouTubeEmbed';
import { SectionWrapper } from '../components/layout/SectionWrapper';
import { getStudentProject, resolveStudentProjectAsset } from '../lib/studentProjects';

export default function StudentProjectPage(){
  const {slug}=useParams();
  const project=getStudentProject(slug);
  if(!project) return <SectionWrapper><p className="text-slate-700">Project not found. <Link to="/student-projects" className="text-orange-700">Back to student projects</Link></p></SectionWrapper>;
  return <>
    <div className="mx-auto max-w-4xl px-5 pt-12 md:px-8 md:pt-16">
      <div className="flex flex-wrap gap-2"><Badge>{project.category}</Badge>{import.meta.env.DEV&&<Badge>{project.status}</Badge>}</div>
      <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-slate-950 md:text-5xl">{project.title}</h1>
      {project.excerpt&&<p className="mt-5 text-lg leading-8 text-slate-500">{project.excerpt}</p>}
      {project.date&&<p className="mt-4 text-sm text-slate-500">{project.date}</p>}
      {project.cover&&<img src={project.cover} alt="" className="mt-8 aspect-[16/8] w-full rounded-xl border border-slate-200 object-cover"/>}
      {project.youtube&&<YouTubeEmbed url={project.youtube} title={`${project.title} video`}/>} 
    </div>
    <SectionWrapper className="max-w-4xl">
      <MarkdownContent content={project.content} resolveAsset={(source)=>resolveStudentProjectAsset(project.assetDirectory,source)} enableYouTube/>
      {project.projectLink&&<a href={project.projectLink} target="_blank" rel="noreferrer" className="focus-ring mt-8 inline-flex items-center gap-2 rounded-md bg-orange-600 px-4 py-2.5 text-sm font-bold text-white">Open project link <ArrowUpRight size={15}/></a>}
    </SectionWrapper>
  </>;
}
