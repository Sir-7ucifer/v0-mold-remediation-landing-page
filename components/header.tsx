"use client"

import { Phone, Mail, Menu, X } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground">
      {/* Top bar with contact info */}
      <div className="hidden border-b border-primary-foreground/10 bg-primary/95 py-2 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6 text-sm">
            <a
              href="tel:502-387-8161"
              className="flex items-center gap-2 transition-colors hover:text-accent"
            >
              <Phone className="h-4 w-4" />
              <span>502-387-8161</span>
            </a>
            <a
              href="mailto:info@mold-men.com"
              className="flex items-center gap-2 transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4" />
              <span>info@mold-men.com</span>
            </a>
          </div>
          <span className="text-sm font-medium text-primary-foreground/80">
            Fast, Professional Mold Remediation Services
          </span>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent">
            <span className="text-xl font-bold text-accent-foreground">M</span>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">THE MOLD MEN</h1>
            <p className="text-xs text-primary-foreground/70">Mold-Men.com</p>
          </div>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <a href="#why-us" className="text-sm font-medium transition-colors hover:text-accent">
            Why Us
          </a>
          <a href="#services" className="text-sm font-medium transition-colors hover:text-accent">
            Services
          </a>
          <a href="#testimonials" className="text-sm font-medium transition-colors hover:text-accent">
            Testimonials
          </a>
          <a href="#contact" className="text-sm font-medium transition-colors hover:text-accent">
            Contact
          </a>
        </div>

        <div className="hidden md:block">
          <Button
            asChild
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <a href="tel:502-387-8161" className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              Call for a Free Quote
            </a>
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="border-t border-primary-foreground/10 bg-primary md:hidden">
          <div className="flex flex-col gap-4 px-4 py-6">
            <a
              href="#why-us"
              className="text-sm font-medium transition-colors hover:text-accent"
              onClick={() => setMobileMenuOpen(false)}
            >
              Why Us
            </a>
            <a
              href="#services"
              className="text-sm font-medium transition-colors hover:text-accent"
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </a>
            <a
              href="#testimonials"
              className="text-sm font-medium transition-colors hover:text-accent"
              onClick={() => setMobileMenuOpen(false)}
            >
              Testimonials
            </a>
            <a
              href="#contact"
              className="text-sm font-medium transition-colors hover:text-accent"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </a>
            <div className="flex flex-col gap-2 border-t border-primary-foreground/10 pt-4">
              <a
                href="tel:502-387-8161"
                className="flex items-center gap-2 text-sm"
              >
                <Phone className="h-4 w-4" />
                502-387-8161
              </a>
              <a
                href="mailto:info@mold-men.com"
                className="flex items-center gap-2 text-sm"
              >
                <Mail className="h-4 w-4" />
                info@mold-men.com
              </a>
            </div>
            <Button
              asChild
              className="mt-2 bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <a href="tel:502-387-8161" className="flex items-center justify-center gap-2">
                <Phone className="h-4 w-4" />
                Call for a Free Quote
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
