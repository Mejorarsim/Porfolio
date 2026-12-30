import { PipelineVisual } from "@/components/pipeline-visual"
import { Reveal } from "@/components/reveal"

export function PlatformSection() {
  return (
    <section id="platform" className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <Reveal>
            <h2 className="text-[32px] leading-[1.1] md:text-[40px] font-bold tracking-[-0.02em] text-foreground">
              <span className="marker">The platform I run</span>
            </h2>
            <p className="mt-4 text-[17px] leading-7 text-muted-foreground">
              REST APIs, Oracle, SQL Server, Delta Sharing and SFTP files all land through one metadata driven
              framework, then move through bronze, silver and gold layers on a Fabric lakehouse. Every table is checked
              against control totals before anyone reports from it.
            </p>
            <p className="mt-4 text-[15px] leading-6 font-semibold text-foreground">
              Click a source in the diagram to send a record through.
            </p>
          </Reveal>
          <Reveal delay={90}>
            <div className="pop rounded-2xl bg-white p-4 md:p-6">
              <PipelineVisual />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
