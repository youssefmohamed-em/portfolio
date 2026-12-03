import ProjectIndex from "./projects/ProjectIndex";
import { ArrowUpRight } from "lucide-react";
export function SectionHeading({ number, title, note }: { number: string; title: string; note: string }) {
  return <div className="section-heading"><div><span className="meta section-number">{number} /</span><h2>{title}</h2></div><span className="meta section-note">{note}</span></div>;
}
export function Projects() { return <section id="projects" className="editorial-section shell"><SectionHeading number="01" title="Selected projects" note="Three products / Three perspectives" /><ProjectIndex /></section>; }
const expertise = [
  { title: "Frontend engineering", description: "Thoughtful interfaces, reusable components, and responsive experiences.", stack: "Angular / React / Next.js / TypeScript" },
  { title: "Backend architecture", description: "Application logic and APIs that connect the interface to the system behind it.", stack: "Node.js / NestJS / REST APIs" },
  { title: "Data & persistence", description: "Structured data and dependable foundations for growing applications.", stack: "MongoDB / PostgreSQL / Neon" },
];
export function Expertise() {
  return <section id="expertise" className="editorial-section shell"><SectionHeading number="02" title="Engineering expertise" note="A connected toolkit" /><div className="expertise-intro"><p>From the first interaction<br />to the last database query.</p><span>One continuous experience.<br />Every layer considered.</span></div><div className="expertise-list">{expertise.map((item, index) => <article key={item.title}><span className="meta">0{index + 1}</span><h3>{item.title}</h3><p>{item.description}</p><span className="meta stack">{item.stack}</span></article>)}</div><div className="learning meta"><span>Currently exploring</span><span>Docker — building a stronger deployment workflow</span></div></section>;
}
export function Experience() {
  return <section id="experience" className="editorial-section shell"><SectionHeading number="03" title="Professional experience" note="Practice & progression" /><div className="split-content"><p className="large-copy">A frontend foundation.<br /><span>A wider perspective.</span></p><div className="prose"><p>My work starts with the interface: translating ideas into responsive applications with Angular, React, Next.js, and TypeScript.</p><p>I am expanding that foundation into backend development, authentication, APIs, and databases to understand the complete application lifecycle.</p><a className="text-link" href="mailto:youssefemam258@gmail.com?subject=Resume%20request">Request my résumé <ArrowUpRight size={16} /></a></div></div></section>;
}
export function About() {
  return <section id="about" className="editorial-section shell"><SectionHeading number="04" title="The person behind the code" note="A little about me" /><div className="split-content"><p className="large-copy">Curious by nature.<br /><span>Intentional by practice.</span></p><div className="prose"><p>I’m Youssef Emam, a developer based in Egypt. I enjoy turning complex ideas into straightforward digital experiences that are easy to use and maintain.</p><p>I care about the details that make a product feel right: a clear interaction, a well-structured component, and a reliable system underneath.</p><div className="about-facts meta"><span>Based in Egypt</span><span>Always learning</span></div></div></div></section>;
}
export function Contact() {
  return <section id="contact" className="contact-section shell"><SectionHeading number="05" title="Have something in mind?" note="Let’s start a conversation" /><a className="contact-display" href="mailto:youssefemam258@gmail.com">LET’S BUILD<br /><span>SOMETHING GOOD.</span><ArrowUpRight aria-hidden="true" /></a><div className="contact-bottom"><a className="text-link email" href="mailto:youssefemam258@gmail.com">youssefemam258@gmail.com <ArrowUpRight size={16} /></a><div className="social-links"><a href="https://github.com/youssefmohamed-em" target="_blank" rel="noopener noreferrer">GitHub &nearr;</a><a href="https://www.linkedin.com/in/youssef-emam-146418217/" target="_blank" rel="noopener noreferrer">LinkedIn &nearr;</a></div></div></section>;
}
