"use client"

import { ArrowDown, ArrowRight, ChevronDown, FileText, Github, Play, X } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { Reveal } from "@/components/reveal"

type Stat = { value: string; label: string }

type Project = {
  title: string
  type: string
  summary: string
  stat: Stat
  problem: string
  approach: string
  result: string
  technologies: string[]
  githubUrl: string
  demoVideo?: string
}

const featured = {
  title: "Data Incident Triage Agent",
  type: "AI Engineering",
  summary:
    "An agent that investigates silent data incidents with read only tools, shows its evidence, and changes nothing in the warehouse without a named, recorded approval.",
  stats: [
    { value: "50 of 54", label: "case runs passed across three live runs" },
    { value: "0", label: "writes without a used approval" },
    { value: "140", label: "automated tests, run on every push" },
  ] as Stat[],
  stages: [
    { name: "Read tools", detail: "6 fixed queries, read only role" },
    { name: "Checked report", detail: "Every claim cites evidence" },
    { name: "Proposal", detail: "One per change" },
    { name: "Named approval", detail: "30 minutes, single use" },
    { name: "Executor", detail: "One transaction, then recheck" },
  ],
  technologies: ["Python", "PostgreSQL", "OpenAI Responses API", "Pydantic", "pytest", "Docker", "GitHub Actions"],
  githubUrl: "https://github.com/Mejorarsim/data-incident-triage-agent",
  caseStudy: "/projects/data-incident-triage-agent/",
}

export function ProjectsSection() {
  const [selectedVideo, setSelectedVideo] = useState<Project | null>(null)
  const [openTitle, setOpenTitle] = useState<string | null>(null)

  const projects: Project[] = [
    {
      title: "Real Time Streaming Pipeline",
      type: "Data Engineering",
      summary:
        "Store level revenue and customer counts within a minute of each transaction, from Kafka through Spark to PostgreSQL and a live dashboard.",
      stat: { value: "Under 300 ms", label: "end to end at 180 events per minute, in development" },
      problem:
        "Batch reporting shows store sales hours after they happen. The goal was store level revenue and customer counts within a minute of each transaction.",
      approach:
        "A Python generator publishes synthetic retail events to three Kafka topics. Spark Structured Streaming aggregates them by store in 1 minute tumbling windows, with a 10 minute watermark for late data, and upserts each window into PostgreSQL so a replay cannot create duplicates. A Streamlit dashboard reads the results.",
      result:
        "Runs at 180 events per minute in the development environment with end to end latency under 300 ms. A sample run produced 1,239 windows covering 4,538 transactions across 10 stores.",
      technologies: ["Apache Kafka", "Spark Structured Streaming", "PostgreSQL", "Streamlit", "Docker", "Python"],
      githubUrl: "https://github.com/Mejorarsim/kafka-spark-streaming-pipeline",
      demoVideo: "/Porfolio/demos/kafka-pipeline.mp4",
    },
    {
      title: "Privacy Preserving Deep Learning",
      type: "AI and ML Research",
      summary:
        "My MSc dissertation: what a formal privacy guarantee costs a human activity recognition model in accuracy, measured on 13,320 videos.",
      stat: { value: "62.77% vs 77.23%", label: "private model against baseline accuracy" },
      problem:
        "Video models can memorise the people in their training data. This MSc dissertation measured how much accuracy a formal privacy guarantee costs.",
      approach:
        "Trained four variants on the UCF101 dataset (13,320 videos): a baseline, differentially private training with Opacus, data augmentation, and both together. Each was compared on accuracy, F1 score, precision and ROC curves.",
      result:
        "The private model reached 62.77% accuracy against 77.23% for the baseline, which puts a number on the trade off so it becomes an explicit decision.",
      technologies: ["Python", "PyTorch", "Opacus", "TensorFlow", "OpenCV", "Differential Privacy"],
      githubUrl: "https://github.com/Mejorarsim/DP-DeepLearning-HAR",
    },
    {
      title: "Intent Classification Chatbot",
      type: "AI and NLP",
      summary:
        "The step where a chatbot works out what a message is asking, built from scratch with NLTK and TensorFlow and no hosted language model.",
      stat: { value: "98%", label: "training accuracy on 98 patterns across 11 intents" },
      problem:
        "A chatbot has to work out what a message is asking before it can answer. This project builds that intent step from scratch, without a hosted language model.",
      approach:
        "Messages are tokenised and lemmatised with NLTK, encoded as a bag of words and passed to a TensorFlow network (two dense layers with dropout, softmax output) that classifies 11 intents. Terminal and desktop interfaces sit on top, with a built in performance test.",
      result:
        "98% training accuracy on 98 patterns with an average response time of 0.048 seconds. The training set is small, so the next step is a held out test set and a larger corpus.",
      technologies: ["Python", "TensorFlow", "Keras", "NLTK", "Tkinter"],
      githubUrl: "https://github.com/Mejorarsim/AI-Chat-Bot",
      demoVideo: "/Porfolio/demos/chatbot.mp4",
    },
    {
      title: "Power BI Dashboards",
      type: "Business Intelligence",
      summary:
        "Reports on Prime Video content, Blinkit grocery sales, an IT budget and a LinkedIn profile that a non technical reader can filter without help.",
      stat: { value: "4 reports", label: "each published as a .pbix file with its source data" },
      problem:
        "Four datasets, each needing a report that a non technical reader can filter and question without help.",
      approach:
        "Built four reports: Amazon Prime Video content by genre, country and rating; Blinkit grocery sales by category; IT budget against actuals and forecast, modelled with separate dimension tables; and a LinkedIn profile dashboard fed by a Python preprocessing notebook.",
      result:
        "Each report is published as a .pbix file alongside its source data, so the model and measures can be opened and checked.",
      technologies: ["Power BI", "DAX", "Power Query", "Python"],
      githubUrl: "https://github.com/Mejorarsim/Power-BI-Dashboards",
    },
  ]

  const earlierWork = [
    { title: "Bike Rental Management System", url: "https://github.com/Mejorarsim/Bike-Rental-App" },
    { title: "Information Visualization System", url: "https://github.com/Mejorarsim/Information-Visualization" },
    { title: "Geo-Localization Analysis of Tweets", url: "https://github.com/Mejorarsim/Geo-Localization" },
  ]

  const sections = (project: Project) => [
    { label: "Problem", text: project.problem },
    { label: "Approach", text: project.approach },
    { label: "Result", text: project.result },
  ]

  const tag = "inline-block rounded-full border-2 border-foreground bg-green px-3 text-[12px] leading-6 font-semibold text-white"

  return (
    <section id="projects" className="py-16 md:py-20 bg-tint-green border-y-2 border-foreground">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <h2 className="text-[32px] leading-[1.1] md:text-[40px] font-bold tracking-[-0.02em] text-foreground">
            <span className="marker" style={{ ["--marker" as string]: "#ffd23f" }}>Projects</span>
          </h2>
          <p className="mt-3 text-[16px] leading-6 text-muted-foreground max-w-2xl">
            Five projects across data engineering and AI. Open any card for the problem, the approach and the result.
          </p>
        </Reveal>

        <Reveal className="mt-8">
          <article className="pop rounded-2xl bg-card p-6 md:p-8">
            <div className="grid gap-8 lg:grid-cols-5 lg:items-center">
              <div className="lg:col-span-3">
                <p className={tag}>{featured.type}</p>
                <h3 className="mt-3 text-[26px] leading-8 font-bold text-foreground text-balance">{featured.title}</h3>
                <p className="mt-3 max-w-xl text-[16px] leading-7 text-muted-foreground">{featured.summary}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={featured.caseStudy} className="btn btn-sm btn-primary">
                    <FileText size={16} strokeWidth={1.5} />
                    Read the case study
                  </Link>
                  <a href={featured.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-secondary">
                    <Github size={16} strokeWidth={1.5} className="text-muted-foreground" />
                    View code
                  </a>
                </div>
              </div>
              <dl className="lg:col-span-2 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {featured.stats.map((stat) => (
                  <div key={stat.label} className="rounded-lg border-2 border-foreground bg-tint-yellow px-4 py-3 flex items-baseline gap-3 sm:block lg:flex">
                    <dd className="text-[20px] leading-7 font-bold text-foreground whitespace-nowrap">{stat.value}</dd>
                    <dt className="text-[13px] leading-5 text-meta">{stat.label}</dt>
                  </div>
                ))}
              </dl>
            </div>

            <ol
              aria-label="How a fix gets made"
              className="mt-8 flex flex-col gap-1 border-t-2 border-foreground pt-6 md:flex-row md:items-stretch md:gap-2"
            >
              {featured.stages.map((stage, index) => (
                <li key={stage.name} className="flex flex-col items-center gap-1 md:flex-1 md:flex-row md:gap-2">
                  <div className="w-full rounded-lg border-2 border-foreground bg-white px-3 py-2 md:h-full">
                    <p className="text-[14px] leading-5 font-semibold text-foreground">{stage.name}</p>
                    <p className="text-[12px] leading-4 text-meta">{stage.detail}</p>
                  </div>
                  {index < featured.stages.length - 1 && (
                    <>
                      <ArrowDown size={16} strokeWidth={2.5} className="shrink-0 text-red md:hidden" aria-hidden="true" />
                      <ArrowRight size={16} strokeWidth={2.5} className="hidden shrink-0 text-red md:block" aria-hidden="true" />
                    </>
                  )}
                </li>
              ))}
            </ol>
            <p className="mt-3 text-[13px] leading-5 text-meta">
              Every step is written to an append only audit log. Built with {featured.technologies.join(", ")}
            </p>
          </article>
        </Reveal>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => {
            const open = openTitle === project.title
            const panelId = `project-detail-${index}`
            return (
              <Reveal key={project.title} delay={index * 90}>
                <article className="pop flex h-full flex-col rounded-2xl bg-card p-6">
                  <p className={`${tag} self-start`}>{project.type}</p>
                  <h3 className="mt-3 text-[20px] leading-7 font-bold text-foreground">{project.title}</h3>
                  <p className="mt-2 text-[15px] leading-6 text-muted-foreground md:min-h-[72px]">{project.summary}</p>

                  <div className="pt-5">
                    <div className="rounded-lg border-2 border-foreground bg-tint-yellow px-4 py-3">
                      <p className="text-[20px] leading-7 font-bold text-foreground">{project.stat.value}</p>
                      <p className="text-[13px] leading-5 text-meta">{project.stat.label}</p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-secondary">
                        <Github size={16} strokeWidth={1.5} className="text-muted-foreground" />
                        View code
                      </a>
                      {project.demoVideo && (
                        <button type="button" onClick={() => setSelectedVideo(project)} className="btn btn-sm btn-yellow">
                          <Play size={16} strokeWidth={1.5} className="text-muted-foreground" />
                          Watch demo
                        </button>
                      )}
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={panelId}
                        onClick={() => setOpenTitle(open ? null : project.title)}
                        className="ml-auto inline-flex h-10 items-center gap-1 text-[14px] font-semibold text-foreground underline decoration-2 underline-offset-4 decoration-red"
                      >
                        {open ? "Hide detail" : "Show detail"}
                        <ChevronDown size={16} strokeWidth={2} className={open ? "rotate-180 transition-transform" : "transition-transform"} aria-hidden="true" />
                      </button>
                    </div>

                    {open && (
                      <div id={panelId} className="mt-5 border-t-2 border-foreground pt-4">
                        <dl className="space-y-3">
                          {sections(project).map((part) => (
                            <div key={part.label}>
                              <dt className="text-[13px] leading-5 font-bold text-red">{part.label}</dt>
                              <dd className="text-[14px] leading-6 text-muted-foreground">{part.text}</dd>
                            </div>
                          ))}
                        </dl>
                        <p className="mt-4 text-[13px] leading-5 text-meta">Built with {project.technologies.join(", ")}</p>
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] leading-5">
          <span className="text-meta">Earlier work</span>
          {earlierWork.map((item) => (
            <a key={item.title} href={item.url} target="_blank" rel="noopener noreferrer" className="text-link">
              {item.title}
            </a>
          ))}
        </p>

        {selectedVideo && (
          <div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedVideo(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedVideo.title} demo`}
              className="bg-card border border-border rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="text-[16px] leading-6 font-medium text-foreground">{selectedVideo.title}</h3>
                <button
                  type="button"
                  aria-label="Close demo"
                  onClick={() => setSelectedVideo(null)}
                  className="p-2 rounded-lg text-muted-foreground transition-colors duration-150 hover:text-foreground hover:bg-raised"
                >
                  <X size={18} strokeWidth={1.5} />
                </button>
              </div>
              <div className="p-4">
                <video className="w-full rounded-lg" controls autoPlay src={selectedVideo.demoVideo}>
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
