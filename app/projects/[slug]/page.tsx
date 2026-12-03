import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/app/data/project";
import ProjectGallery from "@/app/components/projects/ProjectGallery";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(project => project.slug === slug);
  return project ? { title: `${project.name} | Youssef Emam`, description: project.description } : { title: "Project not found" };
}
export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex(project => project.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const previous = projects[(index + projects.length - 1) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return <main id="main" className="case-study shell">
    <Link href="/projects" className="text-link">&larr; All projects</Link>
    <header className="case-intro"><p className="meta">Selected project / {project.number} / {project.category}</p><h1>{project.name}</h1><p className="case-description">{project.description}</p><a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-link">Live project <ArrowUpRight size={16} /></a>{project.accessNote && <p className="project-access">{project.accessNote}</p>}</header>
    <ProjectGallery images={project.images} />
    <section className="case-section"><h2>Project overview</h2><div className="prose"><p>{project.overview}</p><p className="evidence-note">{project.evidence}</p></div></section>
    {project.features?.length ? <section className="case-section"><h2>Visible product features</h2><ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></section> : null}
    {project.role || project.responsibilities?.length ? <section className="case-section"><h2>My role & responsibilities</h2><div className="prose">{project.role && <p>{project.role}</p>}{project.responsibilities?.length ? <ul>{project.responsibilities.map(item => <li key={item}>{item}</li>)}</ul> : null}</div></section> : null}
    {project.implementation && <section className="case-section"><h2>Technical implementation</h2><div className="prose"><p>{project.implementation}</p></div></section>}
    {project.challenges?.length ? <section className="case-section"><h2>Challenges & solutions</h2><div>{project.challenges.map(item => <div className="prose" key={item.challenge}><h3>{item.challenge}</h3><p>{item.solution}</p></div>)}</div></section> : null}
    {project.technologies?.length ? <section className="case-section"><h2>Technologies used</h2><p className="meta">{project.technologies.join(" / ")}</p></section> : null}
    <nav className="project-pagination" aria-label="Project navigation"><Link href={`/projects/${previous.slug}`}><span className="meta">&larr; Previous project</span><span>{previous.name}</span></Link><Link href={`/projects/${next.slug}`}><span className="meta">Next project &rarr;</span><span>{next.name}</span></Link></nav>
  </main>;
}
