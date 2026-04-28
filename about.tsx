import { Quote } from "lucide-react"

export function About() {
  return (
    <section id="about" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-primary font-medium tracking-wider uppercase text-sm mb-4">
              About the Governor
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              A Leader Committed to Service
            </h2>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Pastor Umo Eno was sworn in as the Executive Governor of Akwa Ibom State 
                on May 29, 2023, bringing with him a wealth of experience in business, 
                ministry, and public service.
              </p>
              <p>
                A seasoned entrepreneur and philanthropist, Governor Eno has dedicated 
                his life to empowering communities and creating opportunities for the 
                less privileged. His administration is anchored on the ARISE Agenda - 
                a comprehensive blueprint for transforming Akwa Ibom State.
              </p>
              <p>
                Prior to his election, Pastor Umo Eno served in various capacities, 
                demonstrating exceptional leadership in both the private sector and 
                public service. His vision for Akwa Ibom is one of inclusive growth, 
                sustainable development, and prosperity for all.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="bg-card p-4 rounded-lg border border-border">
                <p className="text-2xl font-bold text-foreground">29th May</p>
                <p className="text-sm text-muted-foreground">Inauguration Date</p>
              </div>
              <div className="bg-card p-4 rounded-lg border border-border">
                <p className="text-2xl font-bold text-foreground">6th Governor</p>
                <p className="text-sm text-muted-foreground">Since 1999</p>
              </div>
            </div>
          </div>

          <div className="bg-card p-8 md:p-12 rounded-2xl border border-border relative">
            <Quote className="w-12 h-12 text-primary/20 absolute top-8 left-8" />
            <div className="relative z-10 pt-8">
              <blockquote className="text-xl md:text-2xl font-medium text-foreground leading-relaxed mb-8 italic">
                {`"Our commitment is to build an Akwa Ibom where every citizen has access 
                to quality education, healthcare, and economic opportunities. Together, 
                we shall ARISE and build a future we can all be proud of."`}
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-bold">UE</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Pastor Umo Eno</p>
                  <p className="text-sm text-muted-foreground">Executive Governor</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
