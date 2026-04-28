import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const contactInfo = [
  {
    icon: MapPin,
    title: "Office Address",
    details: ["Government House", "Uyo, Akwa Ibom State", "Nigeria"],
  },
  {
    icon: Phone,
    title: "Phone Numbers",
    details: ["+234 XXX XXX XXXX", "+234 XXX XXX XXXX"],
  },
  {
    icon: Mail,
    title: "Email Address",
    details: ["info@akwaibomstate.gov.ng", "governor@akwaibomstate.gov.ng"],
  },
  {
    icon: Clock,
    title: "Office Hours",
    details: ["Monday - Friday", "8:00 AM - 5:00 PM"],
  },
]

export function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Get in Touch
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Contact the Governor&apos;s Office
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Have questions, suggestions, or need assistance? Reach out to the Office of the Governor 
            and we&apos;ll be happy to assist you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((item) => (
            <Card key={item.title} className="bg-background border-border text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                {item.details.map((detail, index) => (
                  <p key={index} className="text-sm text-muted-foreground">{detail}</p>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-foreground border-0 overflow-hidden">
          <CardContent className="p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-background mb-4">
                  Stay Connected
                </h3>
                <p className="text-background/80 leading-relaxed mb-6">
                  Follow the Governor on social media and subscribe to our newsletter for the latest 
                  updates on government activities, projects, and announcements.
                </p>
                <div className="flex gap-4">
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    Subscribe to Newsletter
                  </Button>
                  <Button variant="outline" className="border-background/20 text-background hover:bg-background/10">
                    Follow Us
                  </Button>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="grid grid-cols-2 gap-4">
                  {["Facebook", "Twitter/X", "Instagram", "YouTube"].map((social) => (
                    <div key={social} className="w-24 h-24 rounded-lg bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors cursor-pointer">
                      <span className="text-background text-sm font-medium">{social}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
