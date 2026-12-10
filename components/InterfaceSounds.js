"use client"

import { useEffect } from "react"

const interactiveSelector = 'a[href], button:not(:disabled), [role="button"]'

export default function InterfaceSounds() {
  useEffect(() => {
    const sounds = {
      click: new Audio("/sounds/click.wav"),
      highlight: new Audio("/sounds/highlight.wav"),
      terminal: new Audio("/sounds/terminal-click.wav"),
    }

    Object.values(sounds).forEach(sound => { sound.preload = "auto" })

    const play = sound => {
      if (document.documentElement.dataset.soundEnabled === "false") return
      sound.currentTime = 0
      sound.play().catch(error => {
        if (error.name !== "NotAllowedError") console.error("Could not play interface sound.", error)
      })
    }
    const findControl = target => target instanceof Element ? target.closest(interactiveSelector) : null
    const onClick = event => {
      const control = findControl(event.target)
      if (control) play(control.matches(".sidebar-action.terminal") ? sounds.terminal : sounds.click)
    }
    const onPointerOver = event => {
      if (event.pointerType !== "mouse") return
      const control = findControl(event.target)
      if (control && !control.contains(event.relatedTarget)) play(sounds.highlight)
    }

    document.addEventListener("click", onClick)
    document.addEventListener("pointerover", onPointerOver)
    return () => {
      document.removeEventListener("click", onClick)
      document.removeEventListener("pointerover", onPointerOver)
    }
  }, [])

  return null
}
