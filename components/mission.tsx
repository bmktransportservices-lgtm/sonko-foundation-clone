import { HandHeart, Sprout, Users } from "lucide-react"

const pillars = [
  {
    icon: HandHeart,
    title: "Compassion in action",
    body: "We respond fast to emergencies and everyday hardship — from food and shelter to medical aid — meeting people with dignity, never judgment.",
  },
  {
    icon: Sprout,
    title: "Opportunity that lasts",
    body: "We invest in education, skills, and small enterprise so families can build stable, self-reliant futures long after the crisis passes.",
  },
  {
    icon: Users,
    title: "Rooted in community",
    body: "Every program is shaped with local leaders and volunteers, ensuring support reaches the people who need it, in the way they need it.",
  },
]

export function Mission() {
  return (
    <section id="mission" className="bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-[0.16em] text-accent-foreground/70">
            Our Mission
          </span>
          <h2 className="mt-3 text-balance font-heading text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
            Championing social progress where compassion meets opportunity.
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            The African Village Foundation exists to stand with vulnerable communities
            — bridging the gap between urgent need and lasting change. We believe
            dignity is a right, not a privilege, and that opportunity should reach
            every doorstep.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-border bg-card p-7 shadow-sm"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <pillar.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-heading text-xl font-semibold text-foreground">
                {pillar.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
