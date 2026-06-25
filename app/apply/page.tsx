import { ApplyFlow } from "@/components/apply/apply-flow"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default async function ApplyPage({
  searchParams,
}: {
  searchParams: Promise<{ programme?: string }>
}) {
  const { programme } = await searchParams
  return (
    <>
      <SiteHeader />
      <main className="min-h-[70vh] bg-background">
        <ApplyFlow slug={programme ?? "maternal-care"} />
      </main>
      <SiteFooter />
    </>
  )
}
