import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Mission } from "@/components/mission"
import { Programs } from "@/components/programs"
import { AssistanceProgrammes } from "@/components/assistance-programmes"
import { Impact } from "@/components/impact"
import { Stories } from "@/components/stories"
import { Donate } from "@/components/donate"
import { GetInvolved } from "@/components/get-involved"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <div className="min-h-dvh bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <Mission />
        <Programs />
        <AssistanceProgrammes />
        <Impact />
        <Stories />
        <Donate />
        <GetInvolved />
      </main>
      <SiteFooter />
    </div>
  )
}
