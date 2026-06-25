import { programmes } from "@/lib/programmes"

const assistance = programmes

export function AssistanceProgrammes() {
  return (
    <section id="apply" className="relative overflow-hidden bg-primary">
      <div className="absolute inset-0">
        <img
          src="/images/program-rescue.png"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/85" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <span className="text-sm font-semibold uppercase tracking-[0.16em] text-primary-foreground/70">
          How We Help
        </span>
        <h2 className="mt-3 text-balance font-heading text-3xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-4xl">
          Our programmes
        </h2>
        <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-primary-foreground/80">
          Direct assistance designed to restore dignity and unlock opportunity.
          If you or someone you know needs support, apply below.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {assistance.map((item) => (
            <article
              key={item.slug}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <span className="mt-1 h-8 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <h3 className="font-heading text-2xl font-semibold leading-tight text-foreground">
                  {item.title}
                </h3>
              </div>
              <p className="mt-4 flex-1 leading-relaxed text-muted-foreground">
                {item.body}
              </p>
              <span className="mt-5 inline-flex w-fit items-center rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground">
                Beneficiaries: {item.beneficiaries}
              </span>
              <a
                href={`/apply?programme=${item.slug}`}
                className="mt-4 inline-flex w-fit items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Apply now
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
