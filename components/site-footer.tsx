import { Globe, Heart, Mail, MapPin, Phone, Send } from "lucide-react"

const linkGroups = [
  {
    title: "Foundation",
    links: [
      { label: "Our Mission", href: "#mission" },
      { label: "Programs", href: "#programs" },
      { label: "Impact", href: "#impact" },
      { label: "Stories", href: "#stories" },
    ],
  },
  {
    title: "Get Involved",
    links: [
      { label: "Donate", href: "#donate" },
      { label: "Apply for Assistance", href: "#apply" },
      { label: "Get Involved", href: "#get-involved" },
      { label: "Contact Us", href: "#contact" },
    ],
  },
]

const socialLinks = [
  { href: "https://africanvillagefoundation.org", label: "Visit our website", icon: Globe },
  { href: "mailto:hello@africanvillagefoundation.org?subject=Support%20Request", label: "Email us", icon: Mail },
  { href: "tel:+254106355239", label: "Call us", icon: Send },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Heart className="h-4 w-4 fill-current" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-heading text-base font-semibold text-foreground">
                  African Village Foundation
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  Dignity &amp; Opportunity
                </span>
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Championing social progress through rapid relief, education,
              healthcare, and grassroots empowerment across Kenya.
            </p>
            <div className="mt-5 flex gap-3">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {linkGroups.map((group) => (
            <div key={group.title}>
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-foreground">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div id="contact">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-foreground">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                Nairobi, Kenya
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <a href="tel:+254106355239" className="transition-colors hover:text-foreground">
                  +254106355239
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <a href="mailto:hello@africanvillagefoundation.org" className="transition-colors hover:text-foreground">
                  hello@africanvillagefoundation.org
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} African Village Foundation. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <a href="mailto:hello@africanvillagefoundation.org?subject=Privacy%20Policy%20Request" className="transition-colors hover:text-foreground">
              Privacy Policy
            </a>
            <a href="mailto:hello@africanvillagefoundation.org?subject=Terms%20Request" className="transition-colors hover:text-foreground">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
