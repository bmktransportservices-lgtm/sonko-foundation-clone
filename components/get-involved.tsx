import { HeartHandshake, Megaphone, Package } from "lucide-react"

const ways = [
  {
    icon: HeartHandshake,
    title: "Volunteer",
    body: "Join our teams on the ground — from relief drives to mentorship and medical camps.",
    cta: "Sign up to help",
  },
  {
    icon: Package,
    title: "Donate goods",
    body: "Food, clothing, books, and supplies all make a direct difference to families in need.",
    cta: "Arrange a drop-off",
  },
  {
    icon: Megaphone,
    title: "Partner with us",
    body: "Businesses and organizations can amplify impact through sponsorships and joint programs.",
    cta: "Start a conversation",
  },
]

export function GetInvolved() {
  return (
    <section id="get-involved" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
            Get Involved
          </span>
          <h2 className="mt-3 text-balance font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            There are many ways to make a difference.
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-primary-foreground/80">
            Generosity comes in many forms. Find the way that fits you and become
            part of a movement for dignity and opportunity.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {ways.map((way) => (
            <div
              key={way.title}
              className="flex flex-col rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-7"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <way.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-heading text-xl font-semibold">
                {way.title}
              </h3>
              <p className="mt-3 flex-1 leading-relaxed text-primary-foreground/80">
                {way.body}
              </p>
              <a
                href="#donate"
                className="mt-5 text-sm font-semibold text-accent hover:underline"
              >
                {way.cta} &rarr;
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
