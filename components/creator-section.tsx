import { Play, Youtube } from "lucide-react"
import { Reveal } from "@/components/reveal"

const CHANNEL = "https://www.youtube.com/@EvolvingSimran"

export function CreatorSection() {
  return (
    <section id="creator" className="relative overflow-hidden border-b-2 border-foreground bg-red py-16 md:py-20 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-yellow px-3 text-[13px] leading-6 font-semibold text-foreground">
                <Youtube size={16} strokeWidth={2} />
                Evolving Simran
              </p>
              <h2 className="mt-4 text-[32px] leading-[1.1] md:text-[40px] font-bold tracking-[-0.02em]">I create content too</h2>
              <p className="mt-3 max-w-xl text-[17px] leading-7 text-white">
                Away from the pipelines, I share my tech journey and career insights on my YouTube channel.
              </p>
              <a href={CHANNEL} target="_blank" rel="noopener noreferrer" className="btn btn-yellow mt-6">
                <Play size={18} strokeWidth={2.5} fill="currentColor" />
                Watch on YouTube
              </a>
            </div>

            <a
              href={CHANNEL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open the Evolving Simran YouTube channel"
              className="play-tilt pop relative mx-auto flex h-40 w-64 items-center justify-center rounded-3xl bg-white md:h-48 md:w-80"
            >
              <span className="relative block h-20 w-20">
                <span className="ping absolute inset-0 rounded-full bg-yellow" />
                <span className="absolute inset-0 flex items-center justify-center rounded-full border-2 border-foreground bg-yellow">
                  <Play size={32} strokeWidth={2.5} className="translate-x-0.5 text-foreground" fill="currentColor" />
                </span>
              </span>
              <span className="absolute -left-4 -top-4 h-8 w-8 rotate-12 border-2 border-foreground bg-green" />
              <span className="absolute -bottom-3 -right-3 h-10 w-10 rounded-full border-2 border-foreground bg-yellow" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
