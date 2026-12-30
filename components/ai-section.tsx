import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/reveal"

type AiCard = {
  tag: string
  title: string
  text: string
  stat: string
  statLabel: string
  link?: { label: string; url: string }
  tone: string
}

const cards: AiCard[] = [
  {
    tag: "Deep learning",
    title: "Privacy preserving video models",
    text: "For my MSc dissertation I trained four activity recognition models on UCF101 (13,320 videos) with PyTorch and Opacus, and measured what a formal privacy guarantee costs in accuracy.",
    stat: "62.77% vs 77.23%",
    statLabel: "private model against baseline",
    link: { label: "View code", url: "https://github.com/Mejorarsim/DP-DeepLearning-HAR" },
    tone: "bg-red text-white",
  },
  {
    tag: "NLP research",
    title: "Sentiment and sarcasm detection",
    text: "Two published papers on Twitter text: aspect level sentiment analysis for sarcasm detection, and a case study of the SVM algorithm for sentiment classification.",
    stat: "2 papers",
    statLabel: "Springer 2025, Research Square 2023",
    link: { label: "Read the Springer paper", url: "https://link.springer.com/chapter/10.1007/978-981-96-7556-2_23" },
    tone: "bg-yellow text-foreground",
  },
  {
    tag: "Computer vision",
    title: "Emotion recognition, shipped",
    text: "At BCS Infallible Technology I built and trained emotion recognition models with TensorFlow and OpenCV, then containerised the inference service with Docker and deployed it on AWS EC2.",
    stat: "40%",
    statLabel: "accuracy gain over the previous baseline",
    tone: "bg-green text-white",
  },
  {
    tag: "Generative AI",
    title: "Retrieval, vectors and MCP",
    text: "I completed Anthropic's AI Fluency and AI Engineering learning path and work with retrieval augmented generation, vector search and the Model Context Protocol. The governed, reconciled lakehouse I run is the kind of data these systems depend on.",
    stat: "119 tables",
    statLabel: "rebuilt on a Fabric lakehouse with control totals",
    link: {
      label: "See the certificate",
      url: "https://drive.google.com/drive/folders/1VRcPilzqyT9NlwxmttqtYXPpivUGDCUI?usp=sharing",
    },
    tone: "bg-foreground text-yellow",
  },
]

// A small network that fires from inputs to output. Decorative only.
const layers = [
  [30, 80, 130],
  [20, 62, 105, 148],
  [42, 85, 128],
  [85],
]
const xs = [20, 100, 180, 260]

function NetworkVisual() {
  const edges: { key: string; x1: number; y1: number; x2: number; y2: number; delay: number }[] = []
  layers.slice(0, -1).forEach((layer, l) => {
    layer.forEach((y1, i) => {
      layers[l + 1].forEach((y2, j) => {
        edges.push({ key: `${l}-${i}-${j}`, x1: xs[l], y1, x2: xs[l + 1], y2, delay: l * 0.5 + ((i + j) % 3) * 0.15 })
      })
    })
  })
  const fills = ["#ffffff", "#ffd23f", "#1a7f4b", "#d62839"]

  return (
    <svg viewBox="0 0 280 168" aria-hidden="true" className="hidden h-36 w-auto md:block">
      {edges.map((edge) => (
        <line key={edge.key} x1={edge.x1} y1={edge.y1} x2={edge.x2} y2={edge.y2} stroke="#161a1d" strokeWidth="1.5" opacity="0.25">
          <animate attributeName="opacity" values="0.15;0.9;0.15" dur="2.4s" begin={`${edge.delay}s`} repeatCount="indefinite" />
        </line>
      ))}
      {layers.map((layer, l) =>
        layer.map((y) => (
          <circle key={`${l}-${y}`} cx={xs[l]} cy={y} r={l === 3 ? 13 : 9} fill={fills[l]} stroke="#161a1d" strokeWidth="2">
            <animate attributeName="r" values={l === 3 ? "13;16;13" : "9;11;9"} dur="2.4s" begin={`${l * 0.5}s`} repeatCount="indefinite" />
          </circle>
        )),
      )}
    </svg>
  )
}

export function AiSection() {
  return (
    <section id="ai" className="border-y-2 border-foreground bg-tint-yellow py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <div className="flex items-end justify-between gap-8">
            <div>
              <h2 className="text-[32px] leading-[1.1] md:text-[40px] font-bold tracking-[-0.02em] text-foreground">
                <span className="marker" style={{ ["--marker" as string]: "#d62839" }}>
                  AI and machine learning
                </span>
              </h2>
              <p className="mt-3 max-w-2xl text-[16px] leading-6 text-muted-foreground">
                A model is only as good as the data under it. I have worked on both sides: training and shipping
                models, and running the platform that feeds them.
              </p>
            </div>
            <NetworkVisual />
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {cards.map((card, index) => (
            <Reveal key={card.title} delay={index * 80}>
              <article className="pop pop-hover flex h-full flex-col rounded-2xl bg-card p-6">
                <p className={`inline-block self-start rounded-full border-2 border-foreground px-3 text-[12px] leading-6 font-semibold ${card.tone}`}>
                  {card.tag}
                </p>
                <h3 className="mt-3 text-[20px] leading-7 font-bold text-foreground">{card.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-muted-foreground">{card.text}</p>
                <div className="mt-auto pt-5">
                  <p className="text-[24px] leading-8 font-bold tracking-[-0.01em] text-foreground">{card.stat}</p>
                  <p className="font-mono text-[12px] leading-4 text-meta">{card.statLabel}</p>
                  {card.link && (
                    <a
                      href={card.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link mt-4 inline-flex items-center gap-1 text-[14px] leading-5"
                    >
                      {card.link.label}
                      <ArrowUpRight size={16} strokeWidth={2} />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
