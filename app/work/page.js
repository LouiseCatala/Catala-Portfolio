import Link from "next/link"
import Navig from "@/components/Navig"
import ProjectGallery from "@/components/ProjectGallery"
import { projects } from "@/data/content"
import { pageMetadata } from "@/data/seo"
export const metadata = pageMetadata({ path: "/work", title: "Projects | Orland Louise Catala", description: "Explore Orland Louise Catala’s web development, KAWING PH, kiosk, automation, CAD, circuits, hardware, and engineering projects." })
export default function WorkPage() {
  const circuitProjects = projects.filter(project => project.category === "circuits-hardware")
  const sineWaveIndex = circuitProjects.findIndex(project => project.slug === "sine-wave")
  const fastestFingerIndex = circuitProjects.findIndex(project => project.slug === "fastest-finger-game")
  const twoToOneMultiplexerIndex = circuitProjects.findIndex(project => project.slug === "2-to-1-multiplexer")
  const palaySenseIndex = circuitProjects.findIndex(project => project.slug === "kawing-palaysense")
  if (sineWaveIndex !== -1 && fastestFingerIndex !== -1) {
    [circuitProjects[sineWaveIndex], circuitProjects[fastestFingerIndex]] = [circuitProjects[fastestFingerIndex], circuitProjects[sineWaveIndex]]
  }
  if (twoToOneMultiplexerIndex !== -1 && palaySenseIndex !== -1) {
    [circuitProjects[twoToOneMultiplexerIndex], circuitProjects[palaySenseIndex]] = [circuitProjects[palaySenseIndex], circuitProjects[twoToOneMultiplexerIndex]]
  }

  return (
    <>
    <Navig items={[["WEB", "#web-developments"], ["CAD", "#cads"], ["Circuits & Hardware", "#circuits-hardware"]]} brandHref="/" contactHref="/contact" />
    <main className="section work-page">
      <Link href="/" className="eyebrow stack-view-all">← Back to Portfolio</Link>
      <section className="project-section" aria-labelledby="web-developments">
        <ProjectGallery id="web-developments" title="Software & Systems Development" description="Explore my websites and applications, from frontend interfaces to backend services, databases, and IoT integrations." headingLevel={1} items={projects.filter(project => project.category === "web-iot")} />
      </section>
      <section className="project-section" aria-labelledby="cads">
        <ProjectGallery id="cads" title="CADs" description="Explore my AutoCAD projects, technical drawings, and design layouts." items={projects.filter(project => project.category === "autocad")} />
      </section>
      <section className="project-section" aria-labelledby="circuits-hardware">
        <ProjectGallery id="circuits-hardware" title="Circuits & Hardware" description="Explore my circuit designs, KiCad schematics, and PCB layouts." items={circuitProjects} />
      </section>
    </main>
    </>
  )
}
