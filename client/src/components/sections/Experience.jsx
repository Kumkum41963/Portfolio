import React from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    role: "Data Engineering Intern",
    company: "Texas Instruments",
    location: "Bangalore, India",
    period: "June 2026 – Jul 2026",
    highlights: [
      "Architected and validated a 3-node MongoDB Replica Set on K8S using Helm and ArgoCD, conducting PoC and saving the team weeks of preliminary research.",
      "Engineered and automated authorization testing framework for Trino using Python, Pytest, Apache Ranger, and Jenkins, cutting manual validation time by ~80% across CI/CD pipelines.",
      "Established observability for Apache Ranger by integrating Prometheus, Grafana, and Apache Solr, unifying 100% of security audit logs and accelerating access-troubleshooting.",
    ],
    tags: ["Kubernetes", "Helm", "ArgoCD", "MongoDB", "Trino", "Apache Ranger", "Python", "Pytest", "Jenkins", "Prometheus", "Grafana"],
  },
  {
    role: "Undergraduate Research Intern",
    company: "Indira Gandhi Delhi Technical University for Women",
    location: "Delhi, India",
    period: "September 2025",
    highlights: [
      "Architected a real-time ATM fraud detection pipeline using Vector, Redpanda, Quix Streams, ClickHouse, Prometheus, and Grafana, sustaining 36.1 ms end-to-end streaming latency.",
      "Integrated a LightGBM skimming classifier and stateful Haversine velocity checks into the Python stream processor, achieving a 0.9627 PR-AUC and 92.89% recall across simulated transaction streams.",
      "Benchmarked system throughput across 100K+ transactions and co-authored an IEEE-format research paper detailing the architecture.",
    ],
    tags: ["Redpanda", "Quix Streams", "ClickHouse", "Vector", "LightGBM", "Python", "Prometheus", "Grafana"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 scroll-mt-20">
      <div className="container-pad">
        {/* Section Header */}
        <div className="mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1.5 text-xs font-bold tracking-wide text-primary mb-4">
            <Briefcase className="h-3.5 w-3.5" />
            EXPERIENCE
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Where I’ve Worked
          </h2>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            Hands-on engineering experience building scalable data pipelines, cloud-native infrastructure, and real-time streaming systems.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary/60 before:via-border/60 before:to-transparent md:before:ml-6">
          {experiences.map((exp, index) => (
            <div key={index} className="relative pl-12 md:pl-16">
              {/* Timeline Dot */}
              <span className="absolute left-2.5 top-6 flex h-5 w-5 items-center justify-center rounded-full border border-primary/50 bg-background shadow-md md:left-3.5">
                <span className="h-2 w-2 rounded-full bg-primary" />
              </span>

              <div className="glass rounded-3xl border border-border/60 p-6 md:p-8 transition-all duration-300 hover:border-primary/40">
                {/* Top Row: Role, Company, Meta */}
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-foreground">
                      {exp.role}
                    </h3>
                    <div className="mt-1 text-base font-semibold text-primary">
                      {exp.company}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 text-xs font-medium text-muted-foreground sm:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-border/60 bg-card/50 px-3 py-1 text-foreground/90">
                      <Calendar className="h-3.5 w-3.5 text-primary" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-1">
                      <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Bullet Points */}
                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-foreground/85">
                  {exp.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/80" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack Pills */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-xl border border-border/60 bg-card/40 px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}