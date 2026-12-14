"use client"
import { useEffect, useState } from "react"

export default function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => { const f = () => setShow(window.scrollY > 600); f(); window.addEventListener("scroll", f, { passive:true }); return () => window.removeEventListener("scroll", f) }, [])
  return <a href="#top" className={`btt ${show ? "show" : ""}`} aria-label="Back to top">↑</a>
}
