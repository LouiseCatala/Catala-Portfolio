"use client"
import { experience } from "@/data/content"

export default function Experience() {
  return <section id="experience" className="section experience-section"><header className="experience-heading reveal"><div><p className="eyebrow">Hands-on work</p><h2 className="h2">Work Experience</h2></div><p className="muted">Technical care, customer service, and dependable teamwork.</p></header><div className="experience-record">{experience.map((t,index)=><article key={t.title} className="reveal"><div className="experience-period"><span>{String(index + 1).padStart(2,"0")}</span><p className="mono">{t.date}</p></div><div className="experience-role"><h3>{t.title}</h3><p className="muted">{t.org}</p></div><p className="experience-description">{t.text}</p></article>)}</div></section>
}
