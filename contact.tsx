import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-primary font-medium tracking-wider uppercase text-sm mb-4">
            Get In Touch
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
            Contact the Governor&apos;s Office
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            We value your feedback and are committed to serving you. Reach out to us 
            through any of the channels below.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          <div className="bg-card p-6 rounded-xl border border-border text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Address</h3>
            <p className="text-sm text-muted-foreground">
              Government House, Uyo<br />
              Akwa Ibom State, Nigeria
            </p>
          </div>

          <div className="bg-card p-6 rounded-xl border border-border text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Phone className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Phone</h3>
            <p className="text-sm text-muted-foreground">
              +234 (0) 800 000 0000<br />
              +234 (0) 800 000 0001
            </p>
          </div>

          <div className="bg-card p-6 rounded-xl border border-border text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Mail className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Email</h3>
            <p className="text-sm text-muted-foreground">
              info@akwaibomstate.gov.ng<br />
              governor@akwaibomstate.gov.ng
            </p>
          </div>

          <div className="bg-card p-6 rounded-xl border border-border text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Working Hours</h3>
            <p className="text-sm text-muted-foreground">
              Monday - Friday<br />
              8:00 AM - 4:00 PM
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            Send a Message
          </Button>
        </div>
      </div>
    </section>
  )
}
