import { Target, Users, Leaf, Building } from "lucide-react"

const visionItems = [
  {
    icon: Target,
    title: "Strategic Leadership",
    description: "Providing visionary leadership that prioritizes transparency, accountability, and inclusive governance for all Akwa Ibom citizens.",
  },
  {
    icon: Users,
    title: "People-First Approach",
    description: "Placing the welfare and prosperity of our people at the center of every policy and developmental initiative.",
  },
  {
    icon: Leaf,
    title: "Sustainable Development",
    description: "Building a sustainable future through environmental conservation, renewable energy, and responsible resource management.",
  },
  {
    icon: Building,
    title: "Infrastructure Growth",
    description: "Transforming Akwa Ibom through strategic infrastructure development, modern amenities, and urban renewal projects.",
  },
]

export function Vision() {
  return (
    <section id="vision" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-primary font-medium tracking-wider uppercase text-sm mb-4">
            Our Vision
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
            A New Dawn for Akwa Ibom State
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Under the ARISE Agenda, we are committed to building an Akwa Ibom that works 
            for everyone - from our cities to our villages, ensuring no one is left behind 
            in our journey to prosperity.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {visionItems.map((item, index) => (
            <div
              key={index}
              className="bg-card p-6 rounded-xl border border-border hover:border-primary/50 transition-colors group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
