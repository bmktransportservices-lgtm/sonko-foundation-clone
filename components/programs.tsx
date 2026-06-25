// UI components for program display

const programs = [
  {
    image: "/images/program-rescue.png",
    tag: "Emergency Relief",
    title: "Rescue & Rapid Response",
    body: "Our rescue teams deliver food, shelter, and emergency aid to families hit by fire, flood, and crisis — often within hours.",
  },
  {
    image: "/images/program-education.png",
    tag: "Education",
    title: "Scholarships & Schools",
    body: "We fund school fees, uniforms, and learning materials so children can stay in class and chase brighter futures.",
  },
  {
    image: "/images/program-healthcare.png",
    tag: "Healthcare",
    title: "Community Health Outreach",
    body: "Mobile clinics and medical camps bring free checkups, maternal care, and treatment to underserved neighborhoods.",
  },
]

export function Programs() {
  return (
    <section id="programs">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-accent-foreground/70">
              What We Do
            </span>
            <h2 className="mt-3 text-balance font-heading text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
              Programs that meet people where they are.
            </h2>
          </div>
          <p className="max-w-sm text-pretty leading-relaxed text-muted-foreground">
            From the first emergency to the long road of recovery, our work spans
            relief, learning, health, and economic empowerment.
          </p>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {programs.map((program) => (
            <article
              key={program.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="overflow-hidden">
                <img
                  src={program.image || "/placeholder.svg"}
                  alt={program.title}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground/70">
                  {program.tag}
                </span>
                <h3 className="mt-2 font-heading text-xl font-semibold text-foreground">
                  {program.title}
                </h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">
                  {program.body}
                </p>
                <a
                  href="#donate"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                  Support this program
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
