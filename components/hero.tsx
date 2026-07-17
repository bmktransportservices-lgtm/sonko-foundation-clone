import { Button } from "@/components/ui/button"

const stats = [
  { value: "250K+", label: "Lives touched" },
  { value: "47", label: "Counties reached" },
  { value: "12 yrs", label: "Of service" },
]

const trustPills = ["School support", "Emergency relief", "Healthcare access"]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(251,191,36,0.22),_transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.75),rgba(245,240,231,0.95))]">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:py-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Serving communities across Kenya
          </span>

          <h1 className="mt-6 max-w-2xl text-balance font-heading text-4xl font-semibold leading-[1.04] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Every child deserves a safe tomorrow.
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Through rapid relief, education, healthcare, and grassroots
            empowerment, the African Village Foundation brings relief where it is
            most needed — helping vulnerable children and families rebuild with
            dignity and hope.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#donate"
              className="rounded-full bg-accent px-6 py-3 text-base font-semibold text-accent-foreground shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-accent/90"
            >
              Donate Now
            </a>
            <a
              href="#programs"
              className="rounded-full border border-primary/25 bg-transparent px-6 py-3 text-base font-semibold text-primary transition-colors hover:bg-primary/5"
            >
              Sponsor a Child
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {trustPills.map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"
              >
                {pill}
              </span>
            ))}
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-border bg-card/80 p-4 shadow-sm">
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
          <div className="rounded-[2rem] border border-border bg-card p-3 shadow-2xl shadow-primary/5">
            <div className="grid gap-3 sm:grid-cols-2">
              <img
                src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=900&q=80"
                alt="African child smiling in a community setting"
                className="aspect-[4/5] w-full rounded-[1.4rem] object-cover"
              />
              <div className="flex flex-col gap-3">
                <div className="rounded-[1.4rem] bg-primary p-4 text-primary-foreground">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground/80">
                    Your donation helps
                  </p>
                  <p className="mt-2 font-heading text-3xl font-semibold">
                    KES 2,500
                  </p>
                  <p className="mt-1 text-sm text-primary-foreground/85">
                    cover school essentials for one child for a month.
                  </p>
                </div>
                <img
                  src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=900&q=80"
                  alt="African children in need of support and care"
                  className="aspect-[4/3] w-full rounded-[1.4rem] object-cover"
                />
              </div>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-3 max-w-[15rem] rounded-2xl border border-border bg-card p-4 shadow-lg sm:-left-6">
            <p className="font-heading text-2xl font-semibold text-primary">
              100%
            </p>
            <p className="mt-1 text-sm leading-snug text-muted-foreground">
              of every donation goes directly to child-focused community programs.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
