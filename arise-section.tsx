import { Sprout, MapPin, Building2, Shield, GraduationCap } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const ariseItems = [
  {
    letter: "A",
    title: "Agriculture",
    description: "Transforming Akwa Ibom into an agricultural hub through mechanized farming, farmer empowerment programs, and agro-processing initiatives.",
    icon: Sprout,
  },
  {
    letter: "R",
    title: "Rural Development",
    description: "Bridging the urban-rural divide with improved road networks, rural electrification, and community development projects across all 31 LGAs.",
    icon: MapPin,
  },
  {
    letter: "I",
    title: "Infrastructure",
    description: "Building world-class infrastructure including roads, bridges, healthcare facilities, and smart city initiatives for sustainable growth.",
    icon: Building2,
  },
  {
    letter: "S",
    title: "Security",
    description: "Ensuring peace and safety through community policing, security infrastructure, and collaboration with federal security agencies.",
    icon: Shield,
  },
  {
    letter: "E",
    title: "Education",
    description: "Investing in quality education through school renovations, teacher training, scholarships, and technology integration in learning.",
    icon: GraduationCap,
  },
]

export function AriseSection() {
  return (
    <section id="arise" className="py-20 lg:py-32 relative">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-accent font-semibold text-sm tracking-wider uppercase mb-4">
            Development Blueprint
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            The ARISE Agenda
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            A comprehensive development framework designed to transform Akwa Ibom State into a thriving, self-sufficient economy with improved quality of life for all citizens.
          </p>
        </div>

        {/* ARISE Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {ariseItems.map((item, index) => (
            <Card 
              key={item.letter} 
              className={`bg-card border-border hover:border-accent/50 transition-all duration-300 group ${
                index === 4 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <CardContent className="p-6 lg:p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                    <span className="text-accent font-bold text-2xl">{item.letter}</span>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
