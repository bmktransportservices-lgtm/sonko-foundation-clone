import { Quote } from "lucide-react"

const stories = [
  {
    quote:
      "When the fire took everything, the Foundation was the first to arrive. They gave us food, blankets, and the courage to start again.",
    name: "Amina W.",
    role: "Mukuru, Nairobi",
  },
  {
    quote:
      "My daughter is the first in our family to finish secondary school. The scholarship changed the whole story of our home.",
    name: "Joseph K.",
    role: "Machakos County",
  },
  {
    quote:
      "The medical camp caught my mother's illness early. Care like that, free and close to home, saves lives in our village.",
    name: "Grace N.",
    role: "Kisumu County",
  },
]

export function Stories() {
  return (
    <section id="stories" className="bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-[0.16em] text-accent-foreground/70">
            Voices of Change
          </span>
          <h2 className="mt-3 text-balance font-heading text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
            Stories from the communities we serve.
          </h2>
          <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            Behind every donation is a family finding hope again — a child back in
            class, a parent receiving care, and a neighborhood growing stronger.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {stories.map((story) => (
            <figure
              key={story.name}
              className="flex flex-col rounded-[1.6rem] border border-border bg-card p-7 shadow-sm transition-transform duration-300 hover:-translate-y-1"
            >
              <Quote className="h-8 w-8 text-accent" />
              <blockquote className="mt-4 flex-1 text-pretty leading-relaxed text-foreground">
                {story.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <p className="font-heading font-semibold text-foreground">
                  {story.name}
                </p>
                <p className="text-sm text-muted-foreground">{story.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
