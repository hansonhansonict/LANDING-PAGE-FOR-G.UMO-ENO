import { CheckCircle } from "lucide-react"

const achievements = [
  "Completion of major road infrastructure projects across all 31 Local Government Areas",
  "Launch of the Akwa Ibom Youth Empowerment Scheme benefiting thousands of young people",
  "Renovation and equipping of primary healthcare centers across the state",
  "Implementation of free education programs for primary and secondary schools",
  "Agricultural mechanization program supporting over 10,000 farmers",
  "Establishment of the Akwa Ibom Skills Acquisition Centers",
  "Launch of the Housing for All Initiative with thousands of affordable units",
  "Expansion of the Ibom Air fleet and routes for improved connectivity",
]

export function Achievements() {
  return (
    <section id="achievements" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-primary font-medium tracking-wider uppercase text-sm mb-4">
            Our Achievements
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
            Delivering on Our Promises
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Since assuming office, our administration has made significant strides 
            in transforming Akwa Ibom State through strategic projects and initiatives.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="flex items-start gap-4 bg-card p-5 rounded-xl border border-border hover:border-primary/30 transition-colors"
            >
              <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-foreground">{achievement}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-primary/10 rounded-2xl p-8 md:p-12 text-center max-w-4xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Building Together
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
            These achievements are just the beginning. With your continued support 
            and partnership, we will accomplish even more for Akwa Ibom State.
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            <div>
              <p className="text-4xl font-bold text-primary">₦500B+</p>
              <p className="text-sm text-muted-foreground">Infrastructure Investment</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary">100+</p>
              <p className="text-sm text-muted-foreground">Projects Completed</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary">500K+</p>
              <p className="text-sm text-muted-foreground">Lives Impacted</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
