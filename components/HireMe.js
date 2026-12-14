"use client"
import SkillIcon from "./SkillIcon"
import { resume } from "@/data/content"
const contactDirectory = [["01", "GitHub", "https://github.com/LouiseCatala"], ["02", "Phone", "tel:+639682384854"], ["03", "Instagram", "https://www.instagram.com/louisecctl"], ["04", "LinkedIn", "https://www.linkedin.com/in/catala-louise-941a32443/"]]
const ContactIcon = ({ name }) => name === "Phone" ? <svg className="contact-phone-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .8 2.9a2 2 0 0 1-.5 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.4 1.9.7 2.9.8a2 2 0 0 1 1.6 1.9Z" /></svg> : <SkillIcon name={name} colored />

export default function HireMe() {
  return (
    <section id="contact" className="section two contact">
      <div><p className="eyebrow reveal">GET IN TOUCH</p><h2 className="mega reveal">LET’S<br />WORK<br />TOGETHER</h2><p className="lead">Looking for the next problem worth solving.</p><p className="muted">Available for web development, embedded systems, and hands-on technical work.</p><a className="btn dark pill" href={resume}>DOWNLOAD RESUME →</a></div>
      <div className="c-cards">{contactDirectory.map(([n,l,h])=>(<a key={l} className="c-card reveal" href={h} target={h.startsWith("http")?"_blank":undefined} rel="noopener noreferrer"><span className="ic"><ContactIcon name={l} /></span><span><b>{l}</b></span><span className="cn mono">{n}</span><span className="arrow">↗</span></a>))}
        <a className="btn outline pill wide" href="mailto:louise.catala24@gmail.com">SEND ME AN EMAIL →</a></div>
    </section>
  )
}
