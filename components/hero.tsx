import { Phone, Shield, Clock, Award } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary py-20 text-primary-foreground lg:py-32">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent/20 px-4 py-2 text-sm font-medium text-accent">
              <Shield className="h-4 w-4" />
              Licensed & Certified Professionals
            </div>
            <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Professional Mold Remediation & Removal
            </h1>
            <p className="mb-8 text-pretty text-lg text-primary-foreground/80 sm:text-xl">
              Fast, reliable service to keep your home safe. Trust Chase Walkup and his expert team to eliminate mold and restore your peace of mind.
            </p>

            <div className="flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              <Button
                asChild
                size="lg"
                className="w-full bg-accent px-8 py-6 text-lg font-semibold text-accent-foreground shadow-lg transition-all hover:scale-105 hover:bg-accent/90 sm:w-auto"
              >
                <a href="tel:502-387-8161" className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Call for a Free Quote
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full border-primary-foreground/30 bg-transparent px-8 py-6 text-lg text-primary-foreground hover:bg-primary-foreground/10 sm:w-auto"
              >
                <a href="mailto:info@mold-men.com">Email Us Today</a>
              </Button>
            </div>

            <p className="mt-6 text-sm text-primary-foreground/60">
              Call now: <span className="font-semibold text-accent">502-387-8161</span>
            </p>
          </div>

          {/* Stats/Trust indicators */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 backdrop-blur-sm">
              <Clock className="mb-4 h-10 w-10 text-accent" />
              <h3 className="mb-2 text-xl font-bold">24/7 Response</h3>
              <p className="text-sm text-primary-foreground/70">
                Emergency mold situations require immediate action. We respond quickly to protect your home.
              </p>
            </div>
            <div className="rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 backdrop-blur-sm">
              <Award className="mb-4 h-10 w-10 text-accent" />
              <h3 className="mb-2 text-xl font-bold">Certified Experts</h3>
              <p className="text-sm text-primary-foreground/70">
                Fully licensed, insured, and certified in the latest mold remediation techniques.
              </p>
            </div>
            <div className="rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 backdrop-blur-sm sm:col-span-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-4xl font-bold text-accent">500+</p>
                  <p className="text-sm text-primary-foreground/70">Homes Protected</p>
                </div>
                <div className="h-12 w-px bg-primary-foreground/20" />
                <div>
                  <p className="text-4xl font-bold text-accent">100%</p>
                  <p className="text-sm text-primary-foreground/70">Satisfaction</p>
                </div>
                <div className="h-12 w-px bg-primary-foreground/20" />
                <div>
                  <p className="text-4xl font-bold text-accent">10+</p>
                  <p className="text-sm text-primary-foreground/70">Years Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
