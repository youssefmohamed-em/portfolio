import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return <section className="hero shell" id="home" aria-labelledby="hero-title">
    <div className="hero-meta meta"><span>Independent developer / Egypt</span><span>Frontend precision. Full stack thinking.</span></div>
    <div className="hero-composition"><div className="hero-index meta">Portfolio<br /> Selected work & practice</div><h1 id="hero-title">I BUILD DIGITAL<br />SYSTEMS <span>THAT</span><br /><span>WORK.</span></h1></div>
    <div className="hero-bottom"><p>Full Stack Developer</p><div><p className="hero-description">I build scalable web applications, thoughtful interfaces, and reliable backend architectures.</p><div className="hero-actions"><a className="button" href="#projects">Explore selected work <ArrowDown size={16} /></a><a className="text-link" href="mailto:youssefemam258@gmail.com?subject=Resume%20request">Request résumé <ArrowUpRight size={16} /></a></div></div><span className="hero-note meta">Thoughtfully built.<br />Made to last.</span></div>
    <div className="hero-foot meta"><span>Design meets engineering</span><a href="#projects">Scroll to explore &darr;</a></div>
  </section>;
}
