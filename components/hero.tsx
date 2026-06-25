import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:py-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Serving communities across Kenya
          </span>

          <h1 className="mt-6 text-balance font-heading text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Restoring dignity, unlocking opportunity for every life.
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Through rapid relief, education, healthcare, and grassroots
            empowerment, the Mike Sonko Foundation brings compassion where it is
            needed most — building a future where no one is left behind.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#donate"
              className="rounded-full bg-accent px-6 py-3 text-base font-semibold text-accent-foreground hover:bg-accent/90 transition-colors inline-flex items-center justify-center"
            >
              Make a Donation
            </a>
            <a
              href="#get-involved"
              className="rounded-full border border-primary/30 bg-transparent px-6 py-3 text-base font-semibold text-primary hover:bg-primary/5 transition-colors inline-flex items-center justify-center"
            >
              Volunteer With Us
            </a>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
            {[
              { value: "250K+", label: "Lives touched" },
              { value: "47", label: "Counties reached" },
              { value: "12 yrs", label: "Of service" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="font-heading text-3xl font-semibold text-primary">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-sm text-muted-foreground">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-3xl border border-border shadow-xl">
            <img
              src="/images/hero-community.png"
              alt="Joyful Kenyan community members gathered together at golden hour"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -left-3 max-w-[15rem] rounded-2xl border border-border bg-card p-4 shadow-lg sm:-left-6">
            <p className="font-heading text-2xl font-semibold text-primary">
              100%
            </p>
            <p className="mt-1 text-sm leading-snug text-muted-foreground">
              of every donation goes directly to community programs.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
