"use client"

import { useState, type CSSProperties } from "react"
import { ArrowDown, Dices, FileText, Mail, Youtube } from "lucide-react"
import { QueryConsole } from "@/components/query-console"
import { RotatingWords } from "@/components/rotating-words"
import { ToolPlayground } from "@/components/tool-playground"

const stack = [
  "Azure Synapse",
  "Data Factory",
  "Microsoft Fabric",
  "Databricks",
  "PySpark",
  "Python",
  "T-SQL",
  "Delta Lake",
  "Power BI",
  "Terraform",
  "Kafka",
  "Spark Structured Streaming",
  "PyTorch",
  "TensorFlow",
  "Retrieval Augmented Generation",
  "Vector Search",
  "Model Context Protocol",
]

// "Surprise me" cycles through these. Ink outlines stay the same in every theme.
const themes = [
  { bg: "#ffd23f", ink: "#161a1d", accent: "#d62839", accentInk: "#ffffff" },
  { bg: "#1a7f4b", ink: "#ffffff", accent: "#ffd23f", accentInk: "#161a1d" },
  { bg: "#d62839", ink: "#ffffff", accent: "#ffd23f", accentInk: "#161a1d" },
  { bg: "#fffdf8", ink: "#161a1d", accent: "#d62839", accentInk: "#ffffff" },
]

const NAME = "Simran Garg"

function SponsorBadge() {
  return (
    <a
      href="#contact"
      aria-label="Open to sponsored roles in the UK and Europe. Contact me."
      className="badge-wobble absolute -top-20 right-0 z-20 block h-24 w-24 md:-top-16 md:-right-10 md:h-36 md:w-36"
    >
      <svg viewBox="0 0 160 160" className="h-full w-full">
        <circle cx="80" cy="80" r="77" fill="#161a1d" />
        <circle cx="80" cy="80" r="72" fill="#ffffff" stroke="#161a1d" strokeWidth="2" />
        <g className="badge-spin">
          <defs>
            <path id="badge-ring" d="M80,80 m-55,0 a55,55 0 1,1 110,0 a55,55 0 1,1 -110,0" />
          </defs>
          <text fontSize="12.5" fontWeight="700" fill="#161a1d">
            <textPath href="#badge-ring" textLength="336" lengthAdjust="spacing">Open to sponsored roles ✦ UK and Europe ✦</textPath>
          </text>
        </g>
        <circle cx="80" cy="80" r="34" fill="#d62839" stroke="#161a1d" strokeWidth="2" />
        <text x="80" y="76" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
          Hire
        </text>
        <text x="80" y="93" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
          me
        </text>
      </svg>
    </a>
  )
}

export function HeroSection() {
  const [themeIndex, setThemeIndex] = useState(0)
  const theme = themes[themeIndex]
  const vars = {
    backgroundColor: theme.bg,
    "--hero-ink": theme.ink,
    "--hero-accent": theme.accent,
    "--hero-accent-ink": theme.accentInk,
  } as CSSProperties

  const surprise = () => {
    setThemeIndex((current) => (current + 1) % themes.length)
    window.dispatchEvent(new Event("fx:explode"))
  }

  return (
    <>
      <section id="hero" style={vars} className="hero relative min-h-screen flex items-center pt-28 pb-20 lg:pt-24">
        <ToolPlayground className="absolute inset-0 hidden lg:block" />

        <div className="relative max-w-6xl mx-auto px-6 w-full">
          <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-24 lg:gap-14 items-center">
            <div data-avoid className="enter relative z-10 min-w-0">
              <p className="inline-flex items-center gap-3 rounded-2xl sm:rounded-full border-2 border-foreground bg-white px-4 py-1 text-[14px] leading-6 font-semibold text-foreground">
                <span className="ping h-2 w-2 shrink-0 rounded-full bg-green" />
                Seeking sponsored data and AI roles across the UK and Europe
              </p>
              <h1 className="mt-6 text-[32px] leading-[1.1] sm:text-[44px] lg:text-[56px] lg:leading-[1.06] font-bold tracking-[-0.03em] text-[color:var(--hero-ink)]">
                <span aria-label={NAME} className="block whitespace-nowrap">
                  {NAME.split("").map((letter, index) => (
                    <span key={index} aria-hidden="true" className="letter" style={{ ["--i" as string]: index }}>
                      {letter === " " ? " " : letter}
                    </span>
                  ))}
                </span>
                <span className="block whitespace-nowrap min-h-[1.1em] text-[color:var(--hero-accent)]">
                  <RotatingWords words={["data engineer", "AI engineer", "Azure data engineer", "content creator"]} />
                </span>
              </h1>
              <p className="mt-6 max-w-[36rem] text-[18px] leading-7 text-[color:var(--hero-ink)]">
                I'm a Data Engineer at Central Co-op, where I own an enterprise Azure data platform built on Synapse,
                Data Factory, Microsoft Fabric and Databricks. I rebuilt 119 tables across 8 schemas onto a Fabric
                lakehouse, run 600+ source objects through one metadata driven framework and cut a critical workload's
                runtime by 30%. I also come from the model side: deep learning research for my MSc, published NLP
                papers and computer vision models shipped on AWS.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href="#contact" className="btn btn-accent">
                  <Mail size={18} strokeWidth={2} />
                  Contact me
                </a>
                <a href="/Porfolio/Simran_Garg_CV.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  <FileText size={18} strokeWidth={2} />
                  View CV
                </a>
                <a
                  href="https://www.youtube.com/@EvolvingSimran"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ink"
                >
                  <Youtube size={18} strokeWidth={2} />
                  Watch my YouTube
                </a>
              </div>
            </div>

            <div data-avoid className="relative z-10 min-w-0">
              <SponsorBadge />
              <QueryConsole />
            </div>
          </div>
        </div>

        <a
          href="#experience"
          className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[14px] leading-5 font-semibold text-[color:var(--hero-ink)] lg:flex"
        >
          <ArrowDown size={18} strokeWidth={2.5} className="bounce-y" />
          See my experience
        </a>
        <button type="button" onClick={surprise} className="btn btn-sm btn-secondary absolute bottom-5 right-6 z-20">
          <Dices size={18} strokeWidth={2} className="dice" />
          Surprise me
        </button>
      </section>

      {/* tech ticker */}
      <div aria-hidden="true" className="overflow-hidden border-y-2 border-foreground bg-red py-3">
        <div className="marquee">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {stack.map((item, index) => (
                <span key={`${copy}-${item}`} className="flex items-center text-[18px] leading-7 font-semibold text-white">
                  <span className="px-6">{item}</span>
                  <span className={`h-3 w-3 rotate-45 border-2 border-foreground ${index % 2 ? "bg-yellow" : "bg-white"}`} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
