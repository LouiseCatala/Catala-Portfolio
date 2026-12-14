"use client"
import SkillsBento from "./SkillsBento"
import Link from "next/link"

export default function Skills(){return <section id="what-i-can-do" className="section skills-section"><header className="skills-heading"><p className="eyebrow">My capabilities / Software + hardware</p><div className="skills-heading-main"><div className="skills-heading-title"><h2 className="h2">What I Bring to the Table</h2><p className="muted">Practical experience across web applications, electronics, computer care, and customer service—from building systems to supporting everyday operations.</p></div><div className="skills-heading-summary"><Link href="/stack" className="stack-view-all"><span className="stack-link-label">Explore the full tech stack</span> <span aria-hidden="true">&#8599;</span></Link></div></div></header><SkillsBento/></section>}
