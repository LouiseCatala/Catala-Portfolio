"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { techStackWaveItems } from "@/data/tech-stack-wave"
import SkillIcon, { hasSkillLogo } from "./SkillIcon"

const defaults = { frequencies: [170, 310, 350], amplitudes: [1.5, 0.3, 0.8] }
const waveNames = ["Wave 1", "Wave 2", "Wave 3"]
const logoStack = techStackWaveItems.filter(hasSkillLogo)

export default function TechStackWave() {
  const plotRef = useRef(null)
  const svgRef = useRef(null)
  const chipListRef = useRef(null)
  const chartRef = useRef({ width: 0, height: 0, plotWidth: 0, plotHeight: 0, left: 44, right: 12, top: 14, bottom: 42, yMax: 2, spacing: 0, cycle: 0, shift: 0, previous: 0, visible: true, paused: false, showSum: false, frequencies: defaults.frequencies, amplitudes: defaults.amplitudes })
  const [frequencies, setFrequencies] = useState(defaults.frequencies)
  const [amplitudes, setAmplitudes] = useState(defaults.amplitudes)
  const [showSum, setShowSum] = useState(false)
  const [paused, setPaused] = useState(false)

  const config = chartRef.current
  config.frequencies = frequencies
  config.amplitudes = amplitudes
  config.showSum = showSum
  config.paused = paused

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setPaused(preference.matches)
    sync()
    preference.addEventListener("change", sync)
    return () => preference.removeEventListener("change", sync)
  }, [])

  useEffect(() => {
    const plot = plotRef.current
    const svg = svgRef.current
    const chipList = chipListRef.current
    if (!plot || !svg || !chipList) return

    const chips = Array.from(chipList.children)
    const getYMax = () => {
      const highest = config.showSum
        ? config.amplitudes.reduce((sum, value) => sum + value, 0)
        : Math.max(...config.amplitudes)
      return Math.max(2, Math.ceil(highest))
    }
    const xAt = time => config.left + time / 20 * config.plotWidth
    const yAt = value => config.top + (config.yMax - value) / (2 * config.yMax) * config.plotHeight
    const lineValue = (wave, time) => {
      const valueAt = index => config.amplitudes[index] * Math.sin(2 * Math.PI * config.frequencies[index] * (time / 1000 - config.shift))
      if (wave === 3) return valueAt(0) + valueAt(1) + valueAt(2)
      return valueAt(wave)
    }

    const drawGrid = () => {
      config.yMax = getYMax()
      config.plotWidth = Math.max(0, config.width - config.left - config.right)
      config.plotHeight = Math.max(0, config.height - config.top - config.bottom)
      if (!config.plotWidth || !config.plotHeight) return
      svg.setAttribute("viewBox", `0 0 ${config.width} ${config.height}`)
      const grid = []
      for (let value = -config.yMax; value <= config.yMax; value += 1) {
        const y = yAt(value)
        grid.push(`<line class="tech-wave-gridline" x1="${config.left}" x2="${config.width - config.right}" y1="${y}" y2="${y}" />`)
        grid.push(`<text class="tech-wave-axis-label" text-anchor="end" x="${config.left - 8}" y="${y + 4}">${value}</text>`)
      }
      grid.push(`<line class="tech-wave-axis" x1="${config.left}" x2="${config.left}" y1="${config.top}" y2="${config.top + config.plotHeight}" />`)
      for (let tick = 0; tick <= 10; tick += 1) {
        const time = tick * 2
        const x = xAt(time)
        grid.push(`<line class="tech-wave-tick" x1="${x}" x2="${x}" y1="${config.top + config.plotHeight}" y2="${config.top + config.plotHeight + 4}" />`)
        grid.push(`<text class="tech-wave-axis-label" text-anchor="middle" x="${x}" y="${config.top + config.plotHeight + 18}">${time}</text>`)
      }
      grid.push(`<text class="tech-wave-axis-label" text-anchor="middle" x="${config.left + config.plotWidth / 2}" y="${config.height - 6}">Time (ms)</text>`)
      svg.querySelector(".tech-wave-grid").innerHTML = grid.join("")
    }

    const draw = () => {
      if (!config.plotWidth || !config.plotHeight) return
      if (getYMax() !== config.yMax) drawGrid()
      const paths = svg.querySelectorAll(".tech-wave-path")
      const pathData = ["", "", "", ""]
      const step = Math.max(2, config.plotWidth / 400)
      for (let pixel = 0; pixel <= config.plotWidth; pixel += step) {
        const time = pixel / config.plotWidth * 20
        const command = pixel === 0 ? "M" : "L"
        for (let wave = 0; wave < 4; wave += 1) {
          pathData[wave] += `${command}${xAt(time).toFixed(1)} ${yAt(lineValue(wave, time)).toFixed(1)} `
        }
      }
      paths.forEach((path, index) => {
        path.setAttribute("d", pathData[index])
        path.style.display = index === 3 && !config.showSum ? "none" : ""
      })

      const activeWaves = config.showSum ? 4 : 3
      const gap = config.spacing
      const cycle = config.cycle
      if (!gap || !cycle) return
      const scroll = config.shift * 1000 * config.plotWidth / 20
      chips.forEach((chip, index) => {
        const wave = index % activeWaves
        const center = ((index * gap + scroll) % cycle + cycle) % cycle
        const time = center / config.plotWidth * 20
        const nextTime = time + 0.05
        const yValue = lineValue(wave, time)
        const x = xAt(time)
        const y = yAt(yValue)
        const nextY = yAt(lineValue(wave, nextTime))
        const angle = Math.atan2(nextY - y, xAt(nextTime) - x) * 180 / Math.PI
        const fadeRange = Math.max(1, (gap / config.plotWidth) * 20)
        const opacity = Math.max(0, Math.min(1, time / fadeRange, (20 - time) / fadeRange))
        chip.style.left = `${x}px`
        chip.style.top = `${y}px`
        chip.style.opacity = opacity.toFixed(2)
        chip.style.transform = `translate(-50%, -50%) rotate(${angle.toFixed(1)}deg)`
      })
    }

    const measure = () => {
      const rect = plot.getBoundingClientRect()
      config.width = rect.width
      config.height = rect.height
      config.yMax = getYMax()
      config.plotWidth = Math.max(0, config.width - config.left - config.right)
      config.plotHeight = Math.max(0, config.height - config.top - config.bottom)
      const widest = chips.reduce((width, chip) => Math.max(width, chip.offsetWidth), 0)
      config.spacing = widest + 18
      config.cycle = Math.max(config.plotWidth, config.spacing * chips.length)
      drawGrid()
      draw()
    }

    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(plot)
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      config.visible = entry.isIntersecting
    }, { threshold: 0.01 })
    intersectionObserver.observe(plot)
    measure()

    let frame
    const animate = time => {
      const delta = config.previous ? Math.min(time - config.previous, 50) : 0
      config.previous = time
      if (config.visible) {
        if (!config.paused) config.shift += delta / 1000 * 0.0035
        draw()
      }
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
    }
  }, [])

  const updateWave = (setter, index, value) => setter(current => current.map((item, position) => position === index ? value : item))
  const reset = () => {
    setFrequencies(defaults.frequencies)
    setAmplitudes(defaults.amplitudes)
    setShowSum(false)
  }

  return <section className="tech-stack-wave" aria-labelledby="tech-stack-wave-title">
    <header className="tech-wave-heading">
      <div>
        <p className="mono">Three stacked sine waves.</p>
        <h3 id="tech-stack-wave-title">Tech stack</h3>
      </div>
      <Link className="capability-link tech-wave-all-stacks-link" href="/stack#engineering-toolkit"><span className="capability-link-label">View all stacks</span><span className="capability-link-arrow" aria-hidden="true">→</span></Link>
    </header>
    <div className="tech-wave-layout">
      <div className="tech-wave-plot" ref={plotRef}>
        <svg className="tech-wave-svg" ref={svgRef} role="img" aria-label="Three adjustable sine waves across a 0 to 20 millisecond time axis">
          <g className="tech-wave-grid" />
          <path className="tech-wave-path tech-wave-path-1" />
          <path className="tech-wave-path tech-wave-path-2" />
          <path className="tech-wave-path tech-wave-path-3" />
          <path className="tech-wave-path tech-wave-path-sum" />
        </svg>
        <ul className="skill-chips tech-wave-chip-list" ref={chipListRef} aria-label="Technologies shown on the waves">
          {logoStack.map(name => <li key={name} className="tech-wave-chip" aria-label={name}><SkillIcon name={name} colored /></li>)}
        </ul>
      </div>
      <aside className="tech-wave-controls" aria-label="Wave controls">
        <div className="tech-wave-controls-heading"><span>Wave controls</span><span>0–20 ms</span></div>
        <div className="tech-wave-wave-controls">
          {waveNames.map((name, index) => <section className={`tech-wave-control tech-wave-control-${index + 1}`} key={name} aria-label={`${name} settings`}>
            <span className="tech-wave-control-marker" aria-hidden="true" />
            <label className="tech-wave-range"><span>Freq <output>{frequencies[index]} Hz</output></span><input type="range" min="50" max="800" step="10" value={frequencies[index]} onChange={event => updateWave(setFrequencies, index, Number(event.target.value))} aria-label={`${name} frequency`} /></label>
            <label className="tech-wave-range"><span>Amp <output>{amplitudes[index].toFixed(2)}</output></span><input type="range" min="0" max="1.5" step="0.05" value={amplitudes[index]} onChange={event => updateWave(setAmplitudes, index, Number(event.target.value))} aria-label={`${name} amplitude`} /></label>
          </section>)}
        </div>
        <div className="tech-wave-controls-footer">
          <label className="tech-wave-sum-toggle"><input type="checkbox" checked={showSum} onChange={event => setShowSum(event.target.checked)} />Show sum</label>
          <div className="tech-wave-actions">
            <button className="btn outline pill" type="button" onClick={reset}>Reset</button>
            <button className="btn outline pill" type="button" onClick={() => setPaused(value => !value)}>{paused ? "Play" : "Pause"}</button>
          </div>
        </div>
      </aside>
    </div>
  </section>
}
