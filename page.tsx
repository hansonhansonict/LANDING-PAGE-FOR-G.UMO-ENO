import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Vision } from "@/components/vision"
import { About } from "@/components/about"
import { Initiatives } from "@/components/initiatives"
import { Achievements } from "@/components/achievements"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Vision />
      <Initiatives />
      <Achievements />
      <Contact />
      <Footer />
    </main>
  )
}
