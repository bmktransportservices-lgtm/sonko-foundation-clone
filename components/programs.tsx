// UI components for program display

const programs = [
  {
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=80",
    tag: "Emergency Relief",
    title: "Rescue & Rapid Response",
    body: "Our rescue teams deliver food, shelter, and emergency aid to families hit by fire, flood, and crisis — often within hours.",
  },
  {
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
    tag: "Education",
    title: "Scholarships & Schools",
    body: "We fund school fees, uniforms, and learning materials so children can stay in class and chase brighter futures.",
  },
  {
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80",
    tag: "Healthcare",
    title: "Community Health Outreach",
    body: "Mobile clinics and medical camps bring free checkups, maternal care, and treatment to underserved neighborhoods.",
  },
]

export function Programs() {
  return (
    <section id="programs" className="bg-[linear-gradient(180deg,rgba(255,255,255,0.55),rgba(247,244,236,0.82))]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-accent-foreground/70">
              What We Do
            </span>
            <h2 className="mt-3 text-balance font-heading text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
              Programs that meet children and families where they are.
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
              className="group flex flex-col overflow-hidden rounded-[1.6rem] border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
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
