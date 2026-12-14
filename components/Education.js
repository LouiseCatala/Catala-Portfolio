"use client"
import { education } from "@/data/content"

export default function Education() {
  return <section id="education" className="section education-section"><header className="education-heading reveal"><div><p className="eyebrow">Academic background</p><h2 className="h2">Education</h2></div><p className="muted">A foundation in computer engineering and information and communications technology.</p></header><ol className="education-timeline">{education.map(([title,date,school,note],index)=><li key={title} className="reveal"><span className="education-number">{String(index + 1).padStart(2,"0")}</span><p className="education-date mono">{date}</p><div className="education-qualification"><h3>{title}</h3>{note && <p className="muted">{note}</p>}</div><p className="education-school">{school}</p></li>)}</ol></section>
}
