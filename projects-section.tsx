import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "Ibom Deep Seaport",
    category: "Infrastructure",
    description: "A world-class deep seaport project to boost trade and commerce in the state.",
    status: "Ongoing",
  },
  {
    title: "Rural Roads Network",
    category: "Transportation",
    description: "Connecting rural communities with quality roads for economic development.",
    status: "Active",
  },
  {
    title: "Ibom Industrial City",
    category: "Industrialization",
    description: "A mega industrial hub to attract investments and create employment opportunities.",
    status: "Ongoing",
  },
  {
    title: "Agricultural Mechanization",
    category: "Agriculture",
    description: "Providing modern farming equipment to boost agricultural productivity.",
    status: "Active",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Flagship Projects
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
              Building the Future
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Major ongoing and completed projects driving the transformation of Akwa Ibom State.
            </p>
          </div>
          <Button variant="outline" className="gap-2 self-start md:self-auto">
            View All Projects
            <ArrowUpRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <Card key={project.title} className="bg-background border-border overflow-hidden hover:shadow-lg transition-shadow group">
              <CardContent className="p-0">
                <div className="relative h-48 bg-foreground/5">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-2">
                        <span className="text-2xl font-bold text-primary">{String(index + 1).padStart(2, "0")}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{project.category}</span>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-medium">
                      {project.status}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-foreground text-xl mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
