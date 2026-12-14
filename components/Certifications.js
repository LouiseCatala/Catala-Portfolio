"use client"
import Link from "next/link"
import SkillIcon from "./SkillIcon"
import { certifications } from "@/data/content"

export default function Certifications() {
  const featuredCertifications = certifications.filter(certificate => certificate.featured).slice(0, 3)
  return <section id="certifications" className="section certifications-section"><header className="certifications-heading reveal"><div className="certifications-heading-copy"><p className="eyebrow">Professional development</p><h2 className="h2">Certifications</h2><p className="muted">Professional certifications and completed training.</p></div>{certifications.length > 3 && <Link className="certification-action stack-view-all" href="/certifications"><span className="stack-link-label">All certifications</span> <span aria-hidden="true">&#8594;</span></Link>}</header><div className="certification-list">{featuredCertifications.map(certificate=><a key={certificate.title} className="certification-card reveal" href={certificate.file} target="_blank" rel="noopener noreferrer"><div className="certification-card-top"><span className="certification-logo" data-issuer={certificate.issuer}><SkillIcon name={certificate.issuer} colored /></span><span className="certification-type">{certificate.type}</span></div><div className="certification-card-main"><h3>{certificate.title}</h3><p className="certification-issuer">{certificate.issuer}</p></div><span className="certification-verify">View certificate <i aria-hidden="true">&#8599;</i></span></a>)}</div></section>
}
