import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/app/data/project";
import { ProjectScreenshot } from "./ProjectGallery";
export default function ProjectIndex() {
  return <div className="project-index">{projects.map(project => <article className={`project-entry project-entry-${project.number}`} key={project.slug}>
    <div className="project-entry-heading"><span className="meta">{project.number} / {project.category}</span><h3><Link href={`/projects/${project.slug}`}>{project.name}</Link></h3></div>
    <div className="project-entry-preview"><ProjectScreenshot image={project.images[0]} /></div>
    <div className="project-entry-details"><p>{project.description}</p>{project.technologies?.length ? <p className="meta">{project.technologies.join(" / ")}</p> : null}<div className="project-actions"><Link className="text-link" href={`/projects/${project.slug}`}>View case study <ArrowUpRight size={16} /></Link><a className="text-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live project <ArrowUpRight size={16} /></a></div>{project.accessNote && <p className="project-access">{project.accessNote}</p>}</div>
  </article>)}</div>;
}
