import { Phone, Mail, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground">
      {/* Contact CTA Section */}
      <div className="border-b border-primary-foreground/10 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="mb-4 text-3xl font-bold lg:text-4xl">
                Get Your Free Quote Today
              </h2>
              <p className="mb-8 text-lg text-primary-foreground/80">
                Don&apos;t let mold compromise your home and health. Contact Chase Walkup and THE MOLD MEN team for professional, reliable mold remediation services.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="bg-accent px-8 text-accent-foreground hover:bg-accent/90"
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
                  className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
                >
                  <a href="mailto:info@mold-men.com" className="flex items-center gap-2">
                    <Mail className="h-5 w-5" />
                    Email Us
                  </a>
                </Button>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-xl bg-primary-foreground/5 p-6">
                <Phone className="mb-4 h-8 w-8 text-accent" />
                <h3 className="mb-2 font-semibold">Call Us</h3>
                <a
                  href="tel:502-387-8161"
                  className="text-lg font-bold text-accent transition-colors hover:text-accent/80"
                >
                  502-387-8161
                </a>
              </div>
              <div className="rounded-xl bg-primary-foreground/5 p-6">
                <Mail className="mb-4 h-8 w-8 text-accent" />
                <h3 className="mb-2 font-semibold">Email Us</h3>
                <a
                  href="mailto:info@mold-men.com"
                  className="font-bold text-accent transition-colors hover:text-accent/80"
                >
                  info@mold-men.com
                </a>
              </div>
              <div className="rounded-xl bg-primary-foreground/5 p-6">
                <MapPin className="mb-4 h-8 w-8 text-accent" />
                <h3 className="mb-2 font-semibold">Service Area</h3>
                <p className="text-sm text-primary-foreground/80">
                  Louisville, KY & Surrounding Areas
                </p>
              </div>
              <div className="rounded-xl bg-primary-foreground/5 p-6">
                <Clock className="mb-4 h-8 w-8 text-accent" />
                <h3 className="mb-2 font-semibold">Availability</h3>
                <p className="text-sm text-primary-foreground/80">
                  24/7 Emergency Response
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer bottom */}
      <div className="py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                <span className="text-lg font-bold text-accent-foreground">M</span>
              </div>
              <div>
                <h3 className="font-bold">THE MOLD MEN</h3>
                <p className="text-xs text-primary-foreground/60">Owned by Chase Walkup</p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-2 text-center md:items-end md:text-right">
              <div className="flex items-center gap-4 text-sm">
                <a href="tel:502-387-8161" className="flex items-center gap-1 hover:text-accent">
                  <Phone className="h-4 w-4" />
                  502-387-8161
                </a>
                <span className="text-primary-foreground/30">|</span>
                <a href="mailto:info@mold-men.com" className="flex items-center gap-1 hover:text-accent">
                  <Mail className="h-4 w-4" />
                  info@mold-men.com
                </a>
              </div>
              <p className="text-xs text-primary-foreground/60">
                © {new Date().getFullYear()} THE MOLD MEN. All rights reserved. | Mold-Men.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
