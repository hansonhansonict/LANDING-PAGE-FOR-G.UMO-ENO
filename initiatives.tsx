import { GraduationCap, Heart, Wheat, Briefcase, Home, Zap } from "lucide-react"

const initiatives = [
  {
    icon: GraduationCap,
    title: "Education & Skills",
    description: "Investing in quality education, vocational training, and scholarship programs to empower our youth.",
    stats: "50,000+ Beneficiaries",
  },
  {
    icon: Heart,
    title: "Healthcare Access",
    description: "Expanding healthcare infrastructure and ensuring affordable, quality healthcare for all citizens.",
    stats: "200+ Health Centers",
  },
  {
    icon: Wheat,
    title: "Agriculture & Food Security",
    description: "Supporting farmers with modern techniques, equipment, and market access for food sufficiency.",
    stats: "10,000+ Farmers",
  },
  {
    icon: Briefcase,
    title: "Job Creation",
    description: "Creating employment opportunities through entrepreneurship support and industrial development.",
    stats: "25,000+ Jobs Created",
  },
  {
    icon: Home,
    title: "Housing & Urban Development",
    description: "Building affordable housing and modernizing urban infrastructure across the state.",
    stats: "5,000+ Housing Units",
  },
  {
    icon: Zap,
    title: "Power & Energy",
    description: "Improving power supply and exploring renewable energy solutions for sustainable development.",
    stats: "300MW+ Capacity",
  },
]

export function Initiatives() {
  return (
    <section id="initiatives" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-primary font-medium tracking-wider uppercase text-sm mb-4">
            Key Initiatives
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
            The ARISE Agenda in Action
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Our administration is focused on delivering tangible results through 
            strategic initiatives that touch every aspect of life in Akwa Ibom State.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {initiatives.map((initiative, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-xl border border-border hover:border-primary/50 transition-all hover:shadow-lg group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <initiative.icon className="w-7 h-7 text-primary" />
                </div>
                <span className="text-xs font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
                  {initiative.stats}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {initiative.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {initiative.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
