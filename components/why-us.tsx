import { CheckCircle2, Users, Microscope, ShieldCheck, Timer, ThumbsUp } from "lucide-react"

export function WhyUs() {
  const reasons = [
    {
      icon: Users,
      title: "Led by Chase Walkup",
      description:
        "Owner Chase Walkup brings hands-on expertise and a commitment to excellence in every remediation project.",
    },
    {
      icon: Microscope,
      title: "Advanced Detection Methods",
      description:
        "We use state-of-the-art equipment to identify all mold sources, including hidden growth behind walls.",
    },
    {
      icon: ShieldCheck,
      title: "Licensed & Insured",
      description:
        "Fully certified professionals with comprehensive insurance for your complete peace of mind.",
    },
    {
      icon: Timer,
      title: "Rapid Response Time",
      description:
        "We understand the urgency of mold issues and prioritize fast scheduling and efficient service.",
    },
    {
      icon: ThumbsUp,
      title: "Satisfaction Guaranteed",
      description:
        "We stand behind our work with a satisfaction guarantee. Your safety is our top priority.",
    },
    {
      icon: CheckCircle2,
      title: "Complete Remediation",
      description:
        "From inspection to cleanup to prevention, we handle every step of the mold removal process.",
    },
  ]

  return (
    <section id="why-us" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
            Why Choose Us
          </span>
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            The Premier Choice for Mold Remediation
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
            Chase Walkup and his team are dedicated to providing the highest quality mold remediation services in the region.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:border-accent/50 hover:shadow-md"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                <reason.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-card-foreground">{reason.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
