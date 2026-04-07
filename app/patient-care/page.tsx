import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Heart,
  Users,
  Shield,
  Target,
  Lightbulb,
  HandHeart,
  CheckCircle,
  Phone
} from "lucide-react"

export const metadata: Metadata = {
  title: "Patient Care Philosophy | DivineCare LLC",
  description: "Learn about our patient-centered care philosophy and how we prioritize dignity, independence, and personalized care for every client."
}

const values = [
  {
    icon: Heart,
    title: "Compassion",
    description: "We treat every client with genuine kindness, empathy, and understanding, recognizing their unique journey and needs."
  },
  {
    icon: Shield,
    title: "Dignity",
    description: "We respect each individual's right to privacy, autonomy, and self-determination in all aspects of their care."
  },
  {
    icon: Target,
    title: "Excellence",
    description: "We strive for the highest standards of care, continuously improving our services and caregiver training."
  },
  {
    icon: Users,
    title: "Family Partnership",
    description: "We work closely with families to ensure care plans align with their expectations and loved one's preferences."
  }
]

const principles = [
  "Individualized care plans tailored to each client's unique needs",
  "Regular communication with families about care progress",
  "Continuous assessment and adjustment of care strategies",
  "Respect for cultural, religious, and personal preferences",
  "Focus on maintaining and improving quality of life",
  "Encouraging independence while providing necessary support",
  "Building meaningful relationships between caregivers and clients",
  "Creating a safe and comfortable home environment"
]

const approach = [
  {
    icon: Lightbulb,
    title: "Assessment",
    description: "We begin with a comprehensive assessment to understand each client's physical, emotional, and social needs."
  },
  {
    icon: Target,
    title: "Planning",
    description: "We develop personalized care plans in collaboration with clients and their families."
  },
  {
    icon: HandHeart,
    title: "Implementation",
    description: "Our trained caregivers deliver compassionate care according to the established plan."
  },
  {
    icon: CheckCircle,
    title: "Evaluation",
    description: "We regularly review and adjust care plans to ensure optimal outcomes."
  }
]

export default function PatientCarePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary via-background to-muted py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-primary text-sm font-medium mb-4">
                <span className="w-8 h-px bg-primary"></span>
                Patient Care
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-6 text-balance">
                Patient-Centered Care Philosophy
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                At DivineCare LLC, we believe that every individual deserves care that respects their dignity, supports their independence, and enhances their quality of life. Our patient-centered approach puts your loved one at the heart of everything we do.
              </p>
              <Button size="lg" asChild>
                <Link href="/contact">Schedule a Consultation</Link>
              </Button>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/african-social-worker-taking-care-senior-woman-3YdHnwkDzP3eqnit1biwsLSQQFk5iF.jpg"
                  alt="Caregiver helping elderly client with technology"
                  width={600}
                  height={450}
                  className="object-cover w-full h-[400px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="bg-card py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-primary text-sm font-medium mb-4">
              <span className="w-8 h-px bg-primary"></span>
              Our Values
              <span className="w-8 h-px bg-primary"></span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground text-balance">
              The Foundation of Our Care
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <Card key={value.title} className="bg-secondary/30 border-border hover:shadow-lg transition-shadow">
                <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                    <value.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Care Principles Section */}
      <section className="bg-secondary/50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-primary text-sm font-medium mb-4">
                <span className="w-8 h-px bg-primary"></span>
                Our Principles
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-6 text-balance">
                Guiding Principles of Care
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Our care philosophy is built on a set of guiding principles that ensure every client receives the highest quality of care while maintaining their independence and dignity.
              </p>
              <ul className="flex flex-col gap-3">
                {principles.map((principle) => (
                  <li key={principle} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-foreground">{principle}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/side-view-smiley-woman-wheelchair-nu8KNny78biUAf9UDMYpI644SadVgP.jpg"
                  alt="Caregiver assisting client with care documentation"
                  width={600}
                  height={500}
                  className="object-cover w-full h-[450px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Care Approach Section */}
      <section className="bg-card py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-primary text-sm font-medium mb-4">
              <span className="w-8 h-px bg-primary"></span>
              Our Approach
              <span className="w-8 h-px bg-primary"></span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground text-balance">
              How We Deliver Exceptional Care
            </h2>
            <p className="mt-4 text-muted-foreground">
              Our structured approach ensures consistent, high-quality care for every client.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {approach.map((step, index) => (
              <div key={step.title} className="relative flex flex-col items-center text-center">
                <div className="text-6xl font-serif font-bold text-primary/10 mb-4">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <step.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="bg-primary py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-primary-foreground mb-4 text-balance">
            Our Commitment to You
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto leading-relaxed">
            We are committed to providing care that not only meets but exceeds your expectations. Our goal is to become a trusted partner in your loved one's journey, ensuring they receive the support they need to live their best life at home.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">Contact Us Today</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
              <a href="tel:404-399-1294" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                404-399-1294
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
