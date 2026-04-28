import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 lg:pt-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 bg-secondary px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="text-muted-foreground text-sm">Executive Governor, Akwa Ibom State</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 text-balance">
              His Excellency
              <span className="block text-accent">Pastor Umo Eno</span>
            </h1>
            
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
              Building a prosperous Akwa Ibom through the ARISE Agenda — transforming agriculture, rural development, infrastructure, security, and education for a better tomorrow.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
                Explore ARISE Agenda
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="gap-2 border-border text-foreground hover:bg-secondary">
                <Play className="w-4 h-4" />
                Watch Message
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-border">
              <div>
                <p className="text-3xl lg:text-4xl font-bold text-accent">3+</p>
                <p className="text-muted-foreground text-sm mt-1">Years in Office</p>
              </div>
              <div>
                <p className="text-3xl lg:text-4xl font-bold text-accent">500+</p>
                <p className="text-muted-foreground text-sm mt-1">Projects Initiated</p>
              </div>
              <div>
                <p className="text-3xl lg:text-4xl font-bold text-accent">31</p>
                <p className="text-muted-foreground text-sm mt-1">LGAs Covered</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative w-full max-w-md mx-auto lg:max-w-none">
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/30 rounded-full blur-2xl" />
              
              {/* Main image container */}
              <div className="relative bg-card rounded-2xl p-2 border border-border shadow-2xl">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden">
                  <Image
                    src="/images/governor.jpg"
                    alt="His Excellency Pastor Umo Eno, Executive Governor of Akwa Ibom State"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                </div>
                
                {/* Badge */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-6 py-2 rounded-full font-semibold text-sm shadow-lg whitespace-nowrap">
                  ARISE for Akwa Ibom
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
