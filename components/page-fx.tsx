"use client"

import { useEffect, useRef } from "react"

const COLOURS = ["#d62839", "#ffd23f", "#1a7f4b", "#ffffff"]

// Scroll progress bar, a ring that trails the pointer, and a burst of confetti on every click.
export function PageFx() {
  const barRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bar = barRef.current
    const onScroll = () => {
      if (!bar) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    const ring = ringRef.current
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    let frame = 0
    let cleanupPointer = () => {}

    if (ring && finePointer && !reduced) {
      let targetX = 0
      let targetY = 0
      let x = 0
      let y = 0
      let scale = 1
      let targetScale = 1

      const onMove = (event: PointerEvent) => {
        targetX = event.clientX
        targetY = event.clientY
        ring.style.opacity = "1"
        const interactive = (event.target as Element | null)?.closest("a, button, input, textarea, .chip")
        targetScale = interactive ? 1.7 : 1
        ring.dataset.active = interactive ? "true" : "false"
      }
      const tick = () => {
        x += (targetX - x) * 0.2
        y += (targetY - y) * 0.2
        scale += (targetScale - scale) * 0.2
        ring.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`
        frame = requestAnimationFrame(tick)
      }
      const onDown = (event: PointerEvent) => {
        for (let i = 0; i < 12; i++) {
          const spark = document.createElement("span")
          spark.className = "spark"
          spark.style.backgroundColor = COLOURS[i % COLOURS.length]
          spark.style.borderRadius = i % 2 ? "9999px" : "2px"
          document.body.appendChild(spark)
          const angle = (Math.PI * 2 * i) / 12 + Math.random() * 0.5
          const distance = 50 + Math.random() * 50
          const animation = spark.animate(
            [
              { transform: `translate(${event.clientX - 5}px, ${event.clientY - 5}px) scale(1) rotate(0deg)`, opacity: 1 },
              {
                transform: `translate(${event.clientX - 5 + Math.cos(angle) * distance}px, ${
                  event.clientY - 5 + Math.sin(angle) * distance + 30
                }px) scale(0.3) rotate(${180 + Math.random() * 180}deg)`,
                opacity: 0,
              },
            ],
            { duration: 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
          )
          animation.onfinish = () => spark.remove()
        }
      }
      window.addEventListener("pointermove", onMove)
      window.addEventListener("pointerdown", onDown)
      frame = requestAnimationFrame(tick)
      cleanupPointer = () => {
        window.removeEventListener("pointermove", onMove)
        window.removeEventListener("pointerdown", onDown)
        cancelAnimationFrame(frame)
      }
    }

    return () => {
      window.removeEventListener("scroll", onScroll)
      cleanupPointer()
    }
  }, [])

  return (
    <div aria-hidden="true">
      <div ref={barRef} className="progress" />
      <div ref={ringRef} className="cursor-ring" />
    </div>
  )
}
