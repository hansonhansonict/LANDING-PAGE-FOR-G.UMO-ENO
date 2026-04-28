import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-2">
              <p className="text-primary font-medium tracking-wider uppercase text-sm">
                Executive Governor of Akwa Ibom State
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                His Excellency
                <br />
                <span className="text-primary">Pastor Umo Eno</span>
              </h1>
            </div>
            
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              Committed to building a prosperous, inclusive, and sustainable Akwa Ibom State. 
              Together, we are transforming our beloved state through visionary leadership 
              and people-centered governance.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                Explore Our Vision
                <ArrowRight size={18} />
              </Button>
              <Button size="lg" variant="outline" className="border-border text-foreground hover:bg-secondary">
                View Achievements
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-foreground">2023</p>
                <p className="text-sm text-muted-foreground">Sworn In</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <p className="text-3xl font-bold text-foreground">31</p>
                <p className="text-sm text-muted-foreground">Local Governments</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <p className="text-3xl font-bold text-foreground">5M+</p>
                <p className="text-sm text-muted-foreground">Citizens</p>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg">
              {/* Animated decorative rings */}
              <div className="absolute inset-0 rounded-full border-2 border-primary/20 scale-110 animate-pulse" />
              <div className="absolute inset-0 rounded-full border border-primary/10 scale-125" />
              
              {/* Background accent shape */}
              <div className="absolute -bottom-6 -right-6 w-3/4 h-3/4 bg-primary/15 rounded-3xl transform rotate-6 -z-10" />
              <div className="absolute -top-4 -left-4 w-24 h-24 sm:w-32 sm:h-32 bg-primary rounded-full opacity-20 -z-10" />
              
              {/* Main image container with border frame */}
              <div className="relative group">
                {/* Orange accent border */}
                <div className="absolute -inset-1 bg-gradient-to-br from-primary via-primary/80 to-primary/60 rounded-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Image wrapper */}
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden border-4 border-white shadow-2xl">
                  <Image
                    src="/images/governor.jpg"
                    alt="His Excellency Pastor Umo Eno, Governor of Akwa Ibom State"
                    fill
                    sizes="(max-width: 640px) 280px, (max-width: 768px) 384px, (max-width: 1024px) 448px, 512px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                  
                  {/* Subtle overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 via-transparent to-transparent" />
                </div>
                
                {/* Floating badge */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-2 rounded-full shadow-lg text-xs sm:text-sm font-semibold whitespace-nowrap">
                  ARISE Agenda
                </div>
              </div>
              
              {/* Decorative dots pattern */}
              <div className="absolute -right-8 top-1/4 hidden lg:grid grid-cols-3 gap-2">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="w-2 h-2 bg-primary/30 rounded-full" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
