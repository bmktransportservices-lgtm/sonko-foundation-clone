export type Programme = {
  slug: string
  title: string
  body: string
  beneficiaries: string
}

export const programmes: Programme[] = [
  {
    slug: "maternal-care",
    title: "Maternal Care",
    body: "Supporting expectant mothers with delivery costs, baby supplies & postnatal care.",
    beneficiaries: "3,200+",
  },
  {
    slug: "business-capital",
    title: "Business Capital",
    body: "Empowering hustlers with start-up capital for bodaboda, mama mboga & jua kali ventures.",
    beneficiaries: "4,500+",
  },
  {
    slug: "school-fees",
    title: "School Fees",
    body: "Covering primary, secondary & university tuition for bright students from low-income families.",
    beneficiaries: "12,400+",
  },
  {
    slug: "rent-assistance",
    title: "Rent Assistance",
    body: "Helping families in Nairobi's informal settlements stay in their homes during tough times.",
    beneficiaries: "8,200+",
  },
]

export function getProgramme(slug: string | undefined | null) {
  return programmes.find((p) => p.slug === slug)
}

export type Tier = {
  /** Assistance amount the applicant will receive */
  assistance: number
  /** One-time donation (fee) the applicant pays via M-Pesa */
  fee: number
}

export const contributionTiers: Tier[] = [
  { assistance: 5000, fee: 249 },
  { assistance: 10000, fee: 390 },
  { assistance: 14000, fee: 599 },
  { assistance: 15000, fee: 700 },
  { assistance: 20000, fee: 899 },
  { assistance: 30000, fee: 1200 },
]
