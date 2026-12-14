"use client"
import SkillIcon from "./SkillIcon"
import { about } from "@/data/content"

export default function About() {
  return (
    <section id="about" className="section about-section">
      <header className="about-heading reveal"><p className="eyebrow">Professional profile</p><h2 className="h2">About Me</h2></header>
      <div className="about-profile reveal">
        <aside className="about-identity"><img className="avatar" src="/images/2x2.png" alt="Orland Louise Catala" width={160} height={160} loading="lazy" /><p className="eyebrow">Computer Engineering</p><h3>Orland Louise<br />Catala</h3><p className="muted">Angeles City, Philippines</p><nav className="about-socials" aria-label="Professional and social links"><a href="https://www.instagram.com/louisecctl" target="_blank" rel="noopener noreferrer"><span>Instagram</span><i aria-hidden="true"><SkillIcon name="Instagram" colored /></i></a><a href="https://github.com/LouiseCatala" target="_blank" rel="noopener noreferrer"><span>GitHub</span><i aria-hidden="true"><SkillIcon name="GitHub" colored /></i></a><a href="https://www.linkedin.com/in/catala-louise-941a32443/" target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><i aria-hidden="true"><SkillIcon name="LinkedIn" colored /></i></a></nav></aside>
        <div className="about-summary"><p className="about-kicker">A practical, people-focused approach to technology.</p><p>{about.bio}</p><div className="about-stats">{about.stats.map(([l,v])=><div key={l}><span className="mono">{l}</span><strong>{v}</strong></div>)}</div></div>
      </div>
      <div className="about-details reveal">
        <div className="about-current"><p className="eyebrow">Current focus</p><div>{about.currently.map(([a,b], index)=><article key={a}><span className="mono">0{index + 1}</span><div><h3>{a}</h3><p className="muted">{b}</p></div></article>)}</div></div>
        <div className="about-traits"><p className="eyebrow">Professional strengths</p><div>{about.traits.map((t,index)=><span key={t}><i>{String(index + 1).padStart(2,"0")}</i>{t}</span>)}</div></div>
      </div>
    </section>
  )
}
