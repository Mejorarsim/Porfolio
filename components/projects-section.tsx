"use client"

import { ArrowDown, Github, Play, X } from "lucide-react"
import { useState } from "react"
import { Reveal } from "@/components/reveal"

type Project = {
  title: string
  type: string
  problem: string
  approach: string
  result: string
  technologies: string[]
  githubUrl: string
  demoVideo?: string
  lead?: boolean
}

const pipelineStages = [
  { name: "Python generator", detail: "Synthetic retail events as JSON" },
  { name: "Apache Kafka", detail: "3 topics: transactions, inventory, customer events" },
  { name: "Spark Structured Streaming", detail: "1 minute tumbling windows, 10 minute watermark" },
  { name: "PostgreSQL", detail: "Upsert keyed on window and store" },
  { name: "Streamlit dashboard", detail: "Refreshes every 5 seconds" },
]

function PipelineDiagram() {
  return (
    <div
      role="img"
      aria-label="Architecture: Python generator to Apache Kafka to Spark Structured Streaming to PostgreSQL to Streamlit dashboard"
    >
      <p className="text-[13px] leading-5 font-bold text-foreground">Architecture</p>
      <div className="mt-3 flex flex-col items-stretch">
        {pipelineStages.map((stage, index) => (
          <div key={stage.name} className="flex flex-col items-center">
            <div className="w-full rounded-lg border-2 border-foreground bg-tint-yellow px-4 py-2">
              <p className="text-[14px] leading-5 text-foreground">{stage.name}</p>
              <p className="font-mono text-[12px] leading-4 text-meta">{stage.detail}</p>
            </div>
            {index < pipelineStages.length - 1 && (
              <ArrowDown size={18} strokeWidth={2.5} className="bounce-y my-1 text-red" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>
      <p className="mt-3 text-[13px] leading-5 text-meta">All services run under Docker Compose</p>
    </div>
  )
}

export function ProjectsSection() {
  const [selectedVideo, setSelectedVideo] = useState<Project | null>(null)

  const projects: Project[] = [
    {
      title: "Real Time Streaming Pipeline",
      type: "Data Engineering",
      problem:
        "Batch reporting shows store sales hours after they happen. The goal was store level revenue and customer counts within a minute of each transaction.",
      approach:
        "A Python generator publishes synthetic retail events to three Kafka topics. Spark Structured Streaming aggregates them by store in 1 minute tumbling windows, with a 10 minute watermark for late data, and upserts each window into PostgreSQL so a replay cannot create duplicates. A Streamlit dashboard reads the results.",
      result:
        "Runs at 180 events per minute in the development environment with end to end latency under 300 ms. A sample run produced 1,239 windows covering 4,538 transactions across 10 stores.",
      technologies: ["Apache Kafka", "Spark Structured Streaming", "PostgreSQL", "Streamlit", "Docker", "Python"],
      githubUrl: "https://github.com/Mejorarsim/kafka-spark-streaming-pipeline",
      demoVideo: "/Porfolio/demos/kafka-pipeline.mp4",
      lead: true,
    },
    {
      title: "Privacy Preserving Deep Learning for Human Activity Recognition",
      type: "AI and ML Research",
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

  return (
    <section id="projects" className="py-16 md:py-20 bg-tint-green border-y-2 border-foreground">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <h2 className="text-[32px] leading-[1.1] md:text-[40px] font-bold tracking-[-0.02em] text-foreground">
            <span className="marker" style={{ ["--marker" as string]: "#ffd23f" }}>Projects</span>
          </h2>
          <p className="mt-3 text-[16px] leading-6 text-muted-foreground max-w-2xl">
            Four projects across data engineering and AI, each with the problem, the approach and what came out of it
          </p>
        </Reveal>

        <div className="mt-8 grid lg:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 90} className={project.lead ? "lg:col-span-2" : ""}>
            <article className="pop pop-hover h-full rounded-2xl bg-card p-6">
              <div className={project.lead ? "grid md:grid-cols-5 gap-8" : ""}>
                <div className={project.lead ? "md:col-span-3" : ""}>
                  <p className="inline-block rounded-full border-2 border-foreground bg-green px-3 text-[12px] leading-6 font-semibold text-white">{project.type}</p>
                  <h3 className="mt-3 text-[22px] leading-7 font-bold text-foreground text-balance">{project.title}</h3>

                  <dl className="mt-4 space-y-3">
                    {sections(project).map((part) => (
                      <div key={part.label}>
                        <dt className="text-[13px] leading-5 font-bold text-red">{part.label}</dt>
                        <dd className="text-[15px] leading-6 text-muted-foreground">{part.text}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="mt-4 text-[13px] leading-5 text-meta">Built with {project.technologies.join(", ")}</p>

                  <div className="mt-6 flex flex-wrap gap-3">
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
                  </div>
                </div>
                {project.lead && (
                  <div className="md:col-span-2">
                    <PipelineDiagram />
                  </div>
                )}
              </div>
            </article>
            </Reveal>
          ))}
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
