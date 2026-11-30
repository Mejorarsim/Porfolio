"use client"

import { useEffect, useRef } from "react"

const TOOLS = [
  { label: "Azure Synapse", tone: "bg-red text-white" },
  { label: "Microsoft Fabric", tone: "bg-white text-foreground" },
  { label: "Databricks", tone: "bg-green text-white" },
  { label: "PySpark", tone: "bg-foreground text-yellow" },
  { label: "Data Factory", tone: "bg-white text-foreground" },
  { label: "Kafka", tone: "bg-red text-white" },
  { label: "Delta Lake", tone: "bg-green text-white" },
  { label: "T-SQL", tone: "bg-foreground text-yellow" },
  { label: "Python", tone: "bg-white text-foreground" },
  { label: "Terraform", tone: "bg-red text-white" },
  { label: "Power BI", tone: "bg-green text-white" },
]

type Body = { el: HTMLElement; x: number; y: number; vx: number; vy: number; r: number; vr: number; w: number; h: number }

// Tech stickers that drift around their arena, dodge the pointer, steer clear of the text,
// and can be grabbed and thrown. Listens for "fx:explode" to scatter.
export function ToolPlayground({ count = 5, avoid = true, className = "" }: { count?: number; avoid?: boolean; className?: string }) {
  const arenaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const arena = arenaRef.current
    if (!arena || arena.offsetParent === null) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const els = Array.from(arena.querySelectorAll<HTMLElement>("[data-sticker]"))
    let width = arena.clientWidth
    let height = arena.clientHeight
    let obstacles: DOMRect[] = []
    const topInset = avoid ? 70 : 0

    const measure = () => {
      width = arena.clientWidth
      height = arena.clientHeight
      const origin = arena.getBoundingClientRect()
      obstacles = avoid
        ? Array.from(arena.parentElement?.querySelectorAll<HTMLElement>("[data-avoid]") ?? []).map((node) => {
            const rect = node.getBoundingClientRect()
            return new DOMRect(rect.left - origin.left - 36, rect.top - origin.top - 28, rect.width + 72, rect.height + 56)
          })
        : []
    }
    measure()

    const inObstacle = (x: number, y: number) => obstacles.some((o) => x > o.left && x < o.right && y > o.top && y < o.bottom)
    const bodies: Body[] = els.map((el, index) => {
      let x = 0
      let y = 0
      for (let attempt = 0; attempt < 60; attempt++) {
        x = 60 + Math.random() * Math.max(width - 120, 1)
        y = topInset + 24 + Math.random() * Math.max(height - topInset - 48, 1)
        if (!inObstacle(x, y)) break
      }
      const angle = Math.random() * Math.PI * 2
      return { el, x, y, vx: Math.cos(angle) * 0.3, vy: Math.sin(angle) * 0.3, r: (index % 2 ? 1 : -1) * (2 + Math.random() * 4), vr: 0, w: el.offsetWidth, h: el.offsetHeight }
    })
    const place = (b: Body) => {
      b.el.style.transform = `translate3d(${b.x - b.w / 2}px, ${b.y - b.h / 2}px, 0) rotate(${b.r}deg)`
    }
    bodies.forEach((b) => {
      place(b)
      b.el.style.opacity = "1"
    })
    if (reduced) return

    let pointerX = -9999
    let pointerY = -9999
    let dragging: Body | null = null
    let lastX = 0
    let lastY = 0
    let frame = 0
    let running = true

    const local = (event: PointerEvent) => {
      const origin = arena.getBoundingClientRect()
      return [event.clientX - origin.left, event.clientY - origin.top]
    }
    const onMove = (event: PointerEvent) => {
      ;[pointerX, pointerY] = local(event)
      if (dragging) {
        dragging.vx = pointerX - lastX
        dragging.vy = pointerY - lastY
        dragging.x = pointerX
        dragging.y = pointerY
        lastX = pointerX
        lastY = pointerY
      }
    }
    const onDown = (event: PointerEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>("[data-sticker]")
      const body = bodies.find((b) => b.el === target)
      if (!body) return
      event.preventDefault()
      dragging = body
      ;[lastX, lastY] = local(event)
      body.el.style.cursor = "grabbing"
      body.el.style.zIndex = "30"
    }
    const onUp = () => {
      if (!dragging) return
      dragging.vr = 0
      dragging.vx *= 0.4
      dragging.vy *= 0.4
      dragging.el.style.cursor = "grab"
      dragging.el.style.zIndex = ""
      dragging = null
    }
    const explode = () => {
      bodies.forEach((b) => {
        const angle = Math.random() * Math.PI * 2
        const power = 4 + Math.random() * 3
        b.vx = Math.cos(angle) * power
        b.vy = Math.sin(angle) * power
        b.vr = (Math.random() - 0.5) * 2
      })
    }

    const tick = () => {
      if (running) {
        for (const b of bodies) {
          if (b === dragging) {
            place(b)
            continue
          }
          // dodge the pointer
          const dx = b.x - pointerX
          const dy = b.y - pointerY
          const distance = Math.hypot(dx, dy)
          if (distance < 130 && distance > 0.01) {
            const push = ((130 - distance) / 130) * 0.5
            b.vx += (dx / distance) * push
            b.vy += (dy / distance) * push
          }
          // steer out of the text and the diagram
          for (const o of obstacles) {
            if (b.x > o.left && b.x < o.right && b.y > o.top && b.y < o.bottom) {
              const toLeft = b.x - o.left
              const toRight = o.right - b.x
              const toTop = b.y - o.top
              const toBottom = o.bottom - b.y
              const nearest = Math.min(toLeft, toRight, toTop, toBottom)
              if (nearest === toLeft) b.vx -= 0.5
              else if (nearest === toRight) b.vx += 0.5
              else if (nearest === toTop) b.vy -= 0.5
              else b.vy += 0.5
            }
          }
          // settle towards a gentle cruising speed
          const speed = Math.hypot(b.vx, b.vy)
          if (speed > 0.35) {
            b.vx *= 0.95
            b.vy *= 0.95
          } else if (speed < 0.2) {
            b.vx *= 1.03
            b.vy *= 1.03
            if (speed < 0.05) {
              b.vx += (Math.random() - 0.5) * 0.2
              b.vy += (Math.random() - 0.5) * 0.2
            }
          }
          b.vr *= 0.96
          b.x += b.vx
          b.y += b.vy
          b.r += b.vr
          if (b.r > 8) b.r = 8
          if (b.r < -8) b.r = -8
          const halfW = b.w / 2
          const halfH = b.h / 2
          if (b.x < halfW) { b.x = halfW; b.vx = Math.abs(b.vx) }
          if (b.x > width - halfW) { b.x = width - halfW; b.vx = -Math.abs(b.vx) }
          if (b.y < halfH + topInset) { b.y = halfH + topInset; b.vy = Math.abs(b.vy) }
          if (b.y > height - halfH) { b.y = height - halfH; b.vy = -Math.abs(b.vy) }
          place(b)
        }
      }
      frame = requestAnimationFrame(tick)
    }

    const visibility = new IntersectionObserver((entries) => {
      running = entries[0].isIntersecting
    })
    visibility.observe(arena)
    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerup", onUp)
    window.addEventListener("resize", measure)
    window.addEventListener("fx:explode", explode)
    arena.addEventListener("pointerdown", onDown)
    const remeasure = window.setInterval(measure, 1500)
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      window.clearInterval(remeasure)
      visibility.disconnect()
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", onUp)
      window.removeEventListener("resize", measure)
      window.removeEventListener("fx:explode", explode)
      arena.removeEventListener("pointerdown", onDown)
    }
  }, [avoid])

  return (
    <div ref={arenaRef} aria-hidden="true" className={`pointer-events-none overflow-hidden ${className}`}>
      {TOOLS.slice(0, count).map((tool) => (
        <span
          key={tool.label}
          data-sticker
          className={`sticker pointer-events-auto absolute left-0 top-0 select-none ${tool.tone}`}
        >
          {tool.label}
        </span>
      ))}
    </div>
  )
}
