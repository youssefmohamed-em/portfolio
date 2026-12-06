"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
const links = [["Work", "/#projects"], ["Expertise", "/#expertise"], ["About", "/#about"], ["Contact", "/#contact"]];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function escape(event: KeyboardEvent) { if(event.key === "Escape") { setOpen(false); button.current?.focus(); } }
    function outside(event: MouseEvent) { if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false); }
    document.addEventListener("keydown", escape); document.addEventListener("mousedown", outside);
    return () => { document.removeEventListener("keydown", escape); document.removeEventListener("mousedown", outside); };
  }, []);
  return <header ref={header} className="site-header shell"><a className="skip-link" href="#main">Skip to content</a><Link className="wordmark" href="/" onClick={() => setOpen(false)}><Image src="/brand/youssef-emam-wordmark.png" alt="Youssef Emam" width={1205} height={160} preload /></Link><span className="header-role meta">Full Stack Developer</span><button ref={button} className="menu-toggle" aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? "Close -" : "Menu +"}</button><nav id="navigation" aria-label="Main navigation" className={open ? "navigation is-open" : "navigation"}>{links.map(([label, href]) => <Link key={label} href={href} onClick={() => setOpen(false)}>{label}{label === "Contact" && <span aria-hidden="true"> &#8599;</span>}</Link>)}</nav></header>;
}
