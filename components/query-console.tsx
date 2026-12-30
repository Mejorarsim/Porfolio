"use client"

import { useEffect, useRef, useState } from "react"
import { Play } from "lucide-react"
import { portrait } from "@/lib/portrait"

type Token = { text: string; kind?: "kw" | "str" }
type Query = {
  id: string
  tab: string
  lines: Token[][]
  count: string
}

const kw = (text: string): Token => ({ text, kind: "kw" })
const str = (text: string): Token => ({ text, kind: "str" })
const t = (text: string): Token => ({ text })

const queries: Query[] = [
  {
    id: "who",
    tab: "who.sql",
    lines: [[kw("SELECT"), t(" *")], [kw("FROM"), t(" engineers")], [kw("WHERE"), t(" name = "), str("'Simran Garg'"), t(";")]],
    count: "1 row returned",
  },
  {
    id: "impact",
    tab: "impact.sql",
    lines: [[kw("SELECT"), t(" metric, value")], [kw("FROM"), t(" platform_impact")], [kw("WHERE"), t(" employer = "), str("'Central Co-op'"), t(";")]],
    count: "4 rows returned",
  },
  {
    id: "ai",
    tab: "ai_work.sql",
    lines: [[kw("SELECT"), t(" area, proof")], [kw("FROM"), t(" ai_work")], [kw("WHERE"), t(" shipped_or_published = "), kw("TRUE"), t(";")]],
    count: "4 rows returned",
  },
]

const profile = [
  { key: "role", value: "Data engineer, AI engineer" },
  { key: "employer", value: "Central Co-op" },
  { key: "platform", value: "Synapse, Fabric, Databricks" },
  { key: "models", value: "PyTorch, TensorFlow" },
  { key: "education", value: "MSc Data Science, Glasgow" },
]

const impact = [
  { metric: "Tables rebuilt on a Fabric lakehouse", value: "119" },
  { metric: "Source objects in one framework", value: "600+" },
  { metric: "Runtime cut on a critical workload", value: "30%" },
  { metric: "Rows loaded in 3.5 minutes", value: "7.6M" },
]

const aiWork = [
  { area: "Deep learning", proof: "Privacy preserving video models, MSc dissertation" },
  { area: "NLP", proof: "2 published papers on sentiment and sarcasm" },
  { area: "Computer vision", proof: "Emotion recognition, 40% accuracy gain, on AWS" },
  { area: "Generative AI", proof: "RAG, vector search, Model Context Protocol" },
]

const lineLength = (line: Token[]) => line.reduce((sum, token) => sum + token.text.length, 0)

export function QueryConsole() {
  const [active, setActive] = useState(0)
  const [typed, setTyped] = useState(Number.MAX_SAFE_INTEGER)
  const [runId, setRunId] = useState(0)
  const timer = useRef<number | null>(null)
  const query = queries[active]
  const total = query.lines.reduce((sum, line) => sum + lineLength(line), 0)
  const done = typed >= total

  const run = (index: number) => {
    if (timer.current) window.clearInterval(timer.current)
    setActive(index)
    setRunId((current) => current + 1)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(Number.MAX_SAFE_INTEGER)
      return
    }
    const length = queries[index].lines.reduce((sum, line) => sum + lineLength(line), 0)
    setTyped(0)
    timer.current = window.setInterval(() => {
      setTyped((current) => {
        if (current + 2 >= length && timer.current) window.clearInterval(timer.current)
        return current + 2
      })
    }, 18)
  }

  // Type the first query once on load.
  useEffect(() => {
    run(0)
    return () => {
      if (timer.current) window.clearInterval(timer.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  let budget = typed

  return (
    <div className="pop pop-in overflow-hidden rounded-2xl bg-white">
      {/* title bar with one tab per saved query */}
      <div className="flex items-center gap-3 border-b-2 border-foreground bg-tint-yellow px-4 py-2">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full border-2 border-foreground bg-red" />
          <span className="h-3 w-3 rounded-full border-2 border-foreground bg-yellow" />
          <span className="h-3 w-3 rounded-full border-2 border-foreground bg-green" />
        </span>
        <div role="tablist" aria-label="Saved queries" className="flex flex-wrap gap-2">
          {queries.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={index === active}
              onClick={() => run(index)}
              className={`rounded-full border-2 border-foreground px-3 font-mono text-[12px] leading-6 font-semibold transition-colors duration-150 ${
                index === active ? "bg-foreground text-yellow" : "bg-white text-foreground hover:bg-yellow"
              }`}
            >
              {item.tab}
            </button>
          ))}
        </div>
      </div>

      {/* editor */}
      <div className="border-b-2 border-foreground bg-[#fffdf8] px-4 py-3 font-mono text-[14px] leading-6" aria-label={`Query: ${query.lines.map((line) => line.map((token) => token.text).join("")).join(" ")}`}>
        {query.lines.map((line, lineIndex) => (
          <div key={lineIndex} aria-hidden="true" className="flex">
            <span className="w-6 shrink-0 select-none text-meta">{lineIndex + 1}</span>
            <span className="whitespace-pre-wrap">
              {line.map((token, tokenIndex) => {
                const shown = token.text.slice(0, Math.max(0, budget))
                budget -= token.text.length
                const tone = token.kind === "kw" ? "font-bold text-red" : token.kind === "str" ? "font-semibold text-green" : "text-foreground"
                return (
                  <span key={tokenIndex} className={tone}>
                    {shown}
                  </span>
                )
              })}
              {!done && budget <= 0 && budget > -lineLength(line) - 1 && <span className="caret" />}
            </span>
          </div>
        ))}
      </div>

      {/* result grid */}
      <div key={runId} className={`min-h-[268px] p-4 ${done ? "result-in" : "opacity-0"}`}>
        {query.id === "who" && (
          <div className="grid grid-cols-[112px_1fr] gap-4 sm:grid-cols-[168px_1fr] sm:gap-5">
            <div>
              <p className="font-mono text-[12px] leading-5 text-meta">photo</p>
              <div className="overflow-hidden rounded-xl border-2 border-foreground">
                <img
                  src={portrait}
                  alt="Portrait of Simran Garg"
                  width={240}
                  height={300}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>
            <dl className="min-w-0 self-center">
              {profile.map((field) => (
                <div key={field.key} className="border-b border-[color:var(--hairline)] py-1.5">
                  <dt className="font-mono text-[12px] leading-4 text-meta">{field.key}</dt>
                  <dd className="text-[15px] leading-5 font-semibold text-foreground">{field.value}</dd>
                </div>
              ))}
              <div className="py-1.5">
                <dt className="font-mono text-[12px] leading-4 text-meta">open_to_roles</dt>
                <dd className="mt-0.5 inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-green px-2.5 text-[13px] leading-5 font-bold text-white">
                  <span className="ping h-2 w-2 shrink-0 rounded-full bg-yellow" />
                  TRUE
                </dd>
              </div>
            </dl>
          </div>
        )}

        {query.id === "impact" && (
          <table className="w-full text-left">
            <thead>
              <tr className="border-b-2 border-foreground font-mono text-[12px] leading-6 text-meta">
                <th className="font-normal">metric</th>
                <th className="text-right font-normal">value</th>
              </tr>
            </thead>
            <tbody>
              {impact.map((row) => (
                <tr key={row.metric} className="border-b border-[color:var(--hairline)]">
                  <td className="py-3 pr-4 text-[15px] leading-5 text-foreground">{row.metric}</td>
                  <td className="py-3 text-right text-[26px] leading-7 font-bold tracking-[-0.02em] tabular-nums text-red">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {query.id === "ai" && (
          <table className="w-full text-left">
            <thead>
              <tr className="border-b-2 border-foreground font-mono text-[12px] leading-6 text-meta">
                <th className="font-normal">area</th>
                <th className="font-normal">proof</th>
              </tr>
            </thead>
            <tbody>
              {aiWork.map((row, index) => (
                <tr key={row.area} className="border-b border-[color:var(--hairline)]">
                  <td className="py-3 pr-4 align-top">
                    <span className={`chip whitespace-nowrap ${["bg-red text-white", "bg-yellow text-foreground", "bg-green text-white", "bg-white text-foreground"][index]}`}>
                      {row.area}
                    </span>
                  </td>
                  <td className="py-3 text-[15px] leading-6 text-foreground">{row.proof}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* status bar */}
      <div className="flex items-center justify-between gap-3 border-t-2 border-foreground bg-tint-green px-4 py-2">
        <p className="font-mono text-[12px] leading-5 text-foreground" aria-live="polite">
          {done ? query.count : "Running"}
        </p>
        <button type="button" onClick={() => run((active + 1) % queries.length)} className="btn btn-sm btn-yellow">
          <Play size={14} strokeWidth={2.5} fill="currentColor" />
          Run next query
        </button>
      </div>
    </div>
  )
}
