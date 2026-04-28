import { Quote } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/20 -skew-x-12 translate-x-1/4" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <span className="inline-block text-accent font-semibold text-sm tracking-wider uppercase mb-4">
              About the Governor
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
              A Leader Committed to Service
            </h2>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                His Excellency Pastor Umo Eno assumed office as the Executive Governor of Akwa Ibom State on May 29, 2023, bringing with him decades of experience in business, philanthropy, and community service.
              </p>
              <p>
                A trained economist and seasoned administrator, Pastor Umo Eno has dedicated his career to empowering individuals and transforming communities. His ARISE Agenda represents a comprehensive blueprint for sustainable development and prosperity in Akwa Ibom State.
              </p>
              <p>
                Under his leadership, the state has witnessed significant progress in infrastructure development, healthcare delivery, education, and youth empowerment, all while maintaining peace and security across all 31 local government areas.
              </p>
            </div>

            {/* Timeline highlights */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <p className="text-foreground"><span className="font-semibold">May 2023:</span> Inaugurated as Executive Governor</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <p className="text-foreground"><span className="font-semibold">2023-Present:</span> Implementing the ARISE Agenda</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <p className="text-foreground"><span className="font-semibold">Vision:</span> A prosperous Akwa Ibom for all</p>
              </div>
            </div>
          </div>

          {/* Quote Card */}
          <div className="relative">
            <div className="bg-card rounded-2xl p-8 lg:p-12 border border-border relative">
              <Quote className="w-12 h-12 text-accent/30 absolute top-6 left-6" />
              <div className="relative z-10 pt-8">
                <blockquote className="text-xl lg:text-2xl text-foreground font-medium leading-relaxed mb-6">
                  {"\"Our administration is committed to building an Akwa Ibom where every citizen has the opportunity to thrive. Through the ARISE Agenda, we are laying the foundation for sustainable development and shared prosperity.\""}
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-1 h-12 bg-accent rounded-full" />
                  <div>
                    <p className="text-foreground font-semibold">Pastor Umo Eno</p>
                    <p className="text-muted-foreground text-sm">Executive Governor, Akwa Ibom State</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent/10 rounded-full blur-xl" />
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-primary/20 rounded-full blur-xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
