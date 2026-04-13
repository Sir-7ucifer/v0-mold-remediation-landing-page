import { Star, Quote } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah M.",
      location: "Louisville, KY",
      content:
        "Chase and his team were incredibly professional. They found mold we didn't even know was there and handled everything quickly. Highly recommend THE MOLD MEN!",
      rating: 5,
    },
    {
      name: "Michael T.",
      location: "Jeffersontown, KY",
      content:
        "After discovering mold in our basement, we called THE MOLD MEN. They responded the same day and had our home safe again within 48 hours. Outstanding service!",
      rating: 5,
    },
    {
      name: "Jennifer K.",
      location: "St. Matthews, KY",
      content:
        "We were so worried about the mold affecting our family's health. Chase explained everything clearly and his team did an amazing job. Our air quality is better than ever!",
      rating: 5,
    },
  ]

  return (
    <section id="testimonials" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
            Testimonials
          </span>
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            What Our Customers Say
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
            Don&apos;t just take our word for it. Here&apos;s what homeowners have to say about their experience with THE MOLD MEN.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative rounded-xl border border-border bg-card p-6 shadow-sm"
            >
              <Quote className="absolute right-6 top-6 h-8 w-8 text-accent/20" />
              <div className="mb-4 flex">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="mb-6 text-card-foreground">&ldquo;{testimonial.content}&rdquo;</p>
              <div className="border-t border-border pt-4">
                <p className="font-semibold text-card-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
