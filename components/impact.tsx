const stats = [
  { value: "250,000+", label: "People served" },
  { value: "18,500", label: "Scholarships funded" },
  { value: "320", label: "Medical camps held" },
  { value: "47", label: "Counties reached" },
]

export function Impact() {
  return (
    <section id="impact" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
            Our Impact
          </span>
          <h2 className="mt-3 text-balance font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Know that your support is making a real difference.
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-primary-foreground/80">
            We measure success in lives changed. Here is what our donors,
            volunteers, and partners have made possible together.
          </p>
        </div>

        <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-primary-foreground/15 bg-primary-foreground/15 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-primary p-7">
              <dt className="font-heading text-4xl font-semibold text-accent">
                {stat.value}
              </dt>
              <dd className="mt-2 text-sm font-medium uppercase tracking-wide text-primary-foreground/75">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
