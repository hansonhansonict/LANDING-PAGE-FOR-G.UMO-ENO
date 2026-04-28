import { CheckCircle2, TrendingUp, Users, Building, Stethoscope, GraduationCap } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const achievements = [
  {
    icon: Building,
    title: "Infrastructure Development",
    description: "Over 200 kilometers of roads constructed and rehabilitated across the state.",
    stat: "200+ km",
  },
  {
    icon: Stethoscope,
    title: "Healthcare Improvements",
    description: "Upgraded and equipped primary healthcare centers in all 31 local government areas.",
    stat: "31 LGAs",
  },
  {
    icon: GraduationCap,
    title: "Education Enhancement",
    description: "Renovated schools and provided scholarships to over 5,000 students.",
    stat: "5,000+",
  },
  {
    icon: Users,
    title: "Youth Empowerment",
    description: "Trained and empowered over 10,000 youths through various skill acquisition programs.",
    stat: "10,000+",
  },
]

const milestones = [
  "Completion of the Ibom Deep Seaport Phase 1",
  "Launch of the Akwa Ibom Agricultural Transformation Program",
  "Commissioning of new healthcare facilities across all LGAs",
  "Implementation of the Teachers Training and Development Initiative",
  "Expansion of the Ibom Air fleet and route network",
  "Establishment of new industrial parks for SMEs",
]

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-20 lg:py-32 bg-secondary/30 relative">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-accent font-semibold text-sm tracking-wider uppercase mb-4">
            Progress Report
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Key Achievements
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Delivering on our promises through impactful projects and initiatives that are transforming lives across Akwa Ibom State.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {achievements.map((achievement) => (
            <Card key={achievement.title} className="bg-card border-border text-center">
              <CardContent className="p-6">
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <achievement.icon className="w-7 h-7 text-accent" />
                </div>
                <p className="text-3xl font-bold text-accent mb-2">{achievement.stat}</p>
                <h3 className="text-foreground font-semibold mb-2">{achievement.title}</h3>
                <p className="text-muted-foreground text-sm">{achievement.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Milestones */}
        <div className="bg-card rounded-2xl p-8 lg:p-12 border border-border">
          <div className="flex items-center gap-3 mb-8">
            <TrendingUp className="w-6 h-6 text-accent" />
            <h3 className="text-2xl font-bold text-foreground">Key Milestones</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <p className="text-foreground">{milestone}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
