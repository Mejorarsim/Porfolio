"use client"

import { useEffect, useRef, useState } from "react"

const sources = [
  { label: "REST APIs", y: 36 },
  { label: "Oracle, SQL Server", y: 124 },
  { label: "Delta Sharing", y: 212 },
  { label: "SFTP files", y: 300 },
]

// Each fill is a lakehouse layer. Green marks records that passed validation on the way to gold.
const layers = [
  { label: "Bronze", detail: "raw, as landed", y: 40, fill: "#c9793a", text: "#ffffff", sub: "rgba(255,255,255,0.9)" },
  { label: "Silver", detail: "validated", y: 164, fill: "#dfe3e8", text: "#161a1d", sub: "#454b52" },
  { label: "Gold", detail: "119 tables", y: 288, fill: "#ffd23f", text: "#161a1d", sub: "#454b52" },
]

const sourcePath = (y: number) => `M152,${y + 22} C184,${y + 22} 176,190 208,190`
const toBronze = "M352,190 C380,190 376,68 404,68"
const bronzeToSilver = "M462,96 L462,164"
const silverToGold = "M462,220 L462,288"

const HAIRLINE = "#161a1d"
const MONO = "var(--font-geist-mono), ui-monospace, monospace"

export function PipelineVisual() {
  const [animate, setAnimate] = useState(false)
  const [bursts, setBursts] = useState<{ id: number; path: string; fill: string; dur: number }[]>([])
  const nextId = useRef(0)

  const fire = (path: string, fill: string, dur: number, delay: number) => {
    window.setTimeout(() => {
      const id = nextId.current++
      setBursts((current) => [...current, { id, path, fill, dur }])
      window.setTimeout(() => setBursts((current) => current.filter((b) => b.id !== id)), dur * 1000 + 80)
    }, delay)
  }
  const send = (y: number) => {
    fire(sourcePath(y), "#161a1d", 0.7, 0)
    fire(toBronze, "#d62839", 0.6, 700)
    fire(bronzeToSilver, "#c9793a", 0.4, 1300)
    fire(silverToGold, "#1a7f4b", 0.4, 1700)
  }

  useEffect(() => {
    setAnimate(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  }, [])

  return (
    <svg
      viewBox="0 0 540 380"
      role="img"
      aria-label="Diagram: REST APIs, Oracle and SQL Server, Delta Sharing and SFTP files flow through one metadata framework into bronze, silver and gold lakehouse layers"
      className="w-full h-auto"
    >
      <g fill="none" stroke={HAIRLINE} strokeWidth="1.5">
        {sources.map((source) => (
          <path key={source.label} d={sourcePath(source.y)} />
        ))}
        <path d={toBronze} />
        <path d={bronzeToSilver} />
        <path d={silverToGold} />
      </g>

      {/* Records moving through the platform. They take a layer's colour once they reach it. */}
      {animate && (
        <g>
          {sources.map((source, index) => (
            [0, 1].map((n) => (
              <circle key={`${source.label}-${n}`} r="5" fill={["#d62839", "#1a7f4b", "#161a1d", "#c9793a"][index]} stroke="#161a1d" strokeWidth="1">
                <animateMotion dur="2.4s" begin={`-${index * 0.5 + n * 1.2}s`} repeatCount="indefinite" path={sourcePath(source.y)} />
              </circle>
            ))
          ))}
          {[0, 0.8, 1.6].map((delay) => (
            <circle key={`b-${delay}`} r="5" fill="#d62839" stroke="#161a1d" strokeWidth="1">
              <animateMotion dur="2.4s" begin={`-${delay}s`} repeatCount="indefinite" path={toBronze} />
            </circle>
          ))}
          <circle r="5" fill="#c9793a" stroke="#161a1d" strokeWidth="1">
            <animateMotion dur="1.8s" repeatCount="indefinite" path={bronzeToSilver} />
          </circle>
          <circle r="5" fill="#1a7f4b" stroke="#161a1d" strokeWidth="1">
            <animateMotion dur="1.8s" begin="-0.9s" repeatCount="indefinite" path={silverToGold} />
          </circle>
        </g>
      )}

      {bursts.map((burst) => (
        <circle key={burst.id} r="9" fill={burst.fill} stroke="#161a1d" strokeWidth="2">
          <animateMotion
            dur={`${burst.dur}s`}
            begin="indefinite"
            fill="freeze"
            path={burst.path}
            ref={(node) => {
              if (node) (node as unknown as { beginElement: () => void }).beginElement()
            }}
          />
        </circle>
      ))}

      {sources.map((source) => (
        <g
          key={source.label}
          role="button"
          tabIndex={0}
          aria-label={`Send a record from ${source.label}`}
          className="source-node"
          onClick={() => send(source.y)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") send(source.y)
          }}
        >
          <rect x="8" y={source.y} width="144" height="44" rx="8" fill="#fffdf8" stroke="#161a1d" strokeWidth="2" />
          <text x="80" y={source.y + 27} textAnchor="middle" fontSize="13" fontWeight="600" fill="#161a1d">
            {source.label}
          </text>
        </g>
      ))}

      {/* The framework is the one accented thing in the chrome of the diagram */}
      <rect x="208" y="152" width="144" height="76" rx="12" fill="#d62839" stroke="#161a1d" strokeWidth="2" />
      <text x="280" y="186" textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff">
        One framework
      </text>
      <text x="280" y="206" textAnchor="middle" fontSize="11" fontFamily={MONO} fill="rgba(255,255,255,0.92)">
        600+ source objects
      </text>

      {layers.map((layer) => (
        <g key={layer.label}>
          <rect x="404" y={layer.y} width="116" height="56" rx="8" fill={layer.fill} stroke="#161a1d" strokeWidth="2" />
          <text x="462" y={layer.y + 25} textAnchor="middle" fontSize="14" fontWeight="700" fill={layer.text}>
            {layer.label}
          </text>
          <text x="462" y={layer.y + 43} textAnchor="middle" fontSize="11" fontFamily={MONO} fill={layer.sub}>
            {layer.detail}
          </text>
        </g>
      ))}
    </svg>
  )
}
