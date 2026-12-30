import { Reveal } from "@/components/reveal"

const skillCategories = [
  {
    title: "Programming & Scripting",
    skills: ["Python", "PySpark", "Spark SQL", "T-SQL", "Advanced SQL", "R"],
  },
  {
    title: "AI & Machine Learning",
    skills: ["PyTorch", "TensorFlow", "Scikit-Learn", "Deep Learning", "NLP", "Computer Vision", "OpenCV", "Differential Privacy (Opacus)", "Retrieval Augmented Generation", "Vector Search", "Model Context Protocol"],
  },
  {
    title: "Cloud & DevOps",
    skills: ["Azure Synapse Analytics", "Azure Data Factory", "Microsoft Fabric", "Databricks", "Azure Functions", "ADLS Gen2", "Key Vault", "AWS S3/Glue/Redshift", "GCP BigQuery", "Terraform", "Docker", "Azure DevOps", "GitHub Actions", "CI/CD"],
  },
  {
    title: "Data Engineering",
    skills: ["Kimball Star Schemas", "Medallion and Lakehouse", "Delta Lake", "Delta Sharing", "Incremental and Watermark Loads", "CDC", "ELT and ETL", "Kafka", "Spark Structured Streaming", "Airflow", "dbt", "Snowflake"],
  },
  {
    title: "Analytics & Governance",
    skills: ["Power BI", "DAX", "Row Level Security", "Tableau", "Streamlit", "RBAC", "PII Handling", "UK GDPR", "Lineage"],
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "SQL Server", "PostgreSQL", "Oracle", "SAP HANA", "Logic Apps", "Power Automate", "Purview", "REST APIs"],
  },
]

const tones = ["bg-red text-white", "bg-yellow text-foreground", "bg-green text-white"]

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <h2 className="text-[32px] leading-[1.1] md:text-[40px] font-bold tracking-[-0.02em] text-foreground">
            <span className="marker">Skills</span>
          </h2>
          <p className="mt-3 text-[16px] leading-6 text-muted-foreground max-w-2xl">The tools I use across data platforms and machine learning, grouped by the job they do</p>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <Reveal key={category.title} delay={index * 70}>
              <div className="pop pop-hover h-full rounded-2xl bg-card p-6">
                <h3 className="text-[18px] leading-6 font-bold text-foreground">{category.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className={`chip ${tones[index % tones.length]}`}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
