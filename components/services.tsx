import { Search, Trash2, Wind, FileCheck, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Services() {
  const services = [
    {
      icon: Search,
      title: "Mold Inspection",
      description:
        "Comprehensive inspection to identify the type, extent, and source of mold growth in your property.",
    },
    {
      icon: Trash2,
      title: "Mold Removal",
      description:
        "Safe and thorough removal of all mold-affected materials following industry best practices and safety protocols.",
    },
    {
      icon: Wind,
      title: "Air Quality Testing",
      description:
        "Professional testing to measure airborne mold spores and ensure your indoor air is safe to breathe.",
    },
    {
      icon: FileCheck,
      title: "Prevention Plans",
      description:
        "Customized prevention strategies to stop mold from returning and protect your investment long-term.",
    },
  ]

  return (
    <section id="services" className="bg-muted py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Our Services
          </span>
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Comprehensive Mold Solutions
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
            From initial inspection to complete remediation, we provide end-to-end mold removal services.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-xl bg-card p-6 shadow-sm transition-all hover:shadow-lg"
            >
              <div className="absolute right-0 top-0 h-24 w-24 -translate-y-8 translate-x-8 rounded-full bg-accent/5" />
              <div className="relative">
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <service.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-card-foreground">{service.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{service.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 rounded-2xl bg-primary p-8 text-center text-primary-foreground md:p-12">
          <h3 className="mb-4 text-2xl font-bold md:text-3xl">
            Ready to Solve Your Mold Problem?
          </h3>
          <p className="mb-8 text-primary-foreground/80">
            Contact us today for a free inspection and quote. Our team is standing by to help.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="w-full bg-accent px-8 text-accent-foreground hover:bg-accent/90 sm:w-auto"
            >
              <a href="tel:502-387-8161" className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Call 502-387-8161
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 sm:w-auto"
            >
              <a href="mailto:info@mold-men.com">Email info@mold-men.com</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
