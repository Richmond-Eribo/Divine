import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Heart, 
  Users, 
  Clock, 
  Home,
  UserCheck,
  Pill,
  UtensilsCrossed,
  Car,
  Activity,
  Phone,
  MessageSquare,
  ClipboardList,
  Handshake,
  HeartHandshake,
  Quote
} from "lucide-react"

const whyChooseUs = [
  {
    icon: ClipboardList,
    title: "Personalized Care Plans",
    description: "Custom care plans tailored to meet each client's unique needs and preferences."
  },
  {
    icon: UserCheck,
    title: "Professional Caregivers",
    description: "Trained, compassionate caregivers who treat your loved ones like family."
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "Care available when you need it, from a few hours to 24/7 support."
  },
  {
    icon: Home,
    title: "Comfort of Home",
    description: "Quality care delivered in the familiar, comfortable environment of home."
  }
]

const services = [
  { icon: Heart, name: "Companion Care", description: "Meaningful companionship and emotional support" },
  { icon: Users, name: "Personal Care Assistance", description: "Help with daily living activities" },
  { icon: Pill, name: "Medication Reminders", description: "Timely medication management support" },
  { icon: UtensilsCrossed, name: "Meal Preparation", description: "Nutritious meals tailored to dietary needs" },
  { icon: Car, name: "Transportation Assistance", description: "Safe transport to appointments and errands" },
  { icon: Activity, name: "Mobility Support", description: "Help with movement and physical activities" },
]

const howItWorks = [
  {
    step: "01",
    icon: Phone,
    title: "Consultation",
    description: "Schedule a free consultation to discuss your loved one's care needs."
  },
  {
    step: "02",
    icon: ClipboardList,
    title: "Personalized Care Plan",
    description: "We create a customized care plan tailored to specific requirements."
  },
  {
    step: "03",
    icon: Handshake,
    title: "Caregiver Matching",
    description: "We match your loved one with the perfect caregiver for their needs."
  },
  {
    step: "04",
    icon: HeartHandshake,
    title: "Ongoing Support",
    description: "Continuous monitoring and adjustments to ensure the best care."
  }
]

const testimonials = [
  {
    quote: "DivineCare has been a blessing for our family. The caregivers are professional, compassionate, and truly care about my mother's well-being. I couldn't ask for better care.",
    author: "Michelle Johnson",
    role: "Daughter of Client",
    image: "/images/testimonial-1.jpg"
  },
  {
    quote: "The personalized care plan they created for my father has made such a difference. He's happier, more active, and loves his caregiver. Highly recommend DivineCare!",
    author: "Robert Williams",
    role: "Son of Client",
    image: "/images/testimonial-2.jpg"
  }
]

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-secondary via-background to-muted overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-6">
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground leading-tight text-balance">
                Compassionate Home Care, Tailored to Your Loved One's Needs
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                DivineCare LLC provides personalized home care services that promote independence, dignity, and quality of life.
              </p>
              <div className="flex flex-wrap gap-4 mt-2">
                <Button size="lg" asChild>
                  <Link href="/contact">Book Consultation</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="tel:404-399-1294" className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    Call Now
                  </a>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/home%20service-ETunt6j5GeG5uuReU2UNWuoth4epaW.jpg"
                  alt="Caregiver discussing care plan with elderly couple at home"
                  width={600}
                  height={500}
                  className="object-cover w-full h-[400px] lg:h-[500px]"
                  priority
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground rounded-xl p-4 shadow-lg hidden md:block">
                <div className="flex items-center gap-3">
                  <Heart className="h-8 w-8" />
                  <div>
                    <p className="text-2xl font-bold">10+</p>
                    <p className="text-sm opacity-90">Years of Care</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-card py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/social-worker-taking-care-senior-woman-mH84saFcl0qFV1hm34fqu5irvBxXiL.jpg"
                  alt="Caregiver sharing a joyful moment with elderly client"
                  width={600}
                  height={500}
                  className="object-cover w-full h-[400px] lg:h-[500px]"
                />
              </div>
            </div>
            <div className="flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 text-primary text-sm font-medium">
                <span className="w-8 h-px bg-primary"></span>
                About DivineCare
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground text-balance">
                Dedicated to Providing Exceptional Home Care
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                DivineCare LLC provides compassionate, personalized home care services designed to support individuals in the comfort of their homes. We collaborate closely with families to create customized care plans tailored to each client's needs.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our mission is to enhance the quality of life for our clients while providing peace of mind for their families. We believe that everyone deserves to age with dignity, independence, and the support they need to thrive.
              </p>
              <Button className="w-fit mt-2" asChild>
                <Link href="/patient-care">Learn More About Our Approach</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-secondary/15 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-primary text-sm font-medium mb-4">
              <span className="w-8 h-px bg-primary"></span>
              Why Choose Us
              <span className="w-8 h-px bg-primary"></span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground text-balance">
              Why Families Trust DivineCare
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item) => (
              <Card key={item.title} className="bg-card border-border hover:shadow-lg transition-shadow">
                <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                    <item.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-card py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-primary text-sm font-medium mb-4">
              <span className="w-8 h-px bg-primary"></span>
              Our Services
              <span className="w-8 h-px bg-primary"></span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground text-balance">
              Comprehensive Home Care Services
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Card key={service.name} className="bg-secondary/10 border-border hover:bg-secondary/20 transition-colors group">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{service.name}</h3>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button variant="outline" size="lg" asChild>
              <Link href="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-primary/70 text-primary-foreground py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-primary-foreground/80 text-sm font-medium mb-4">
              <span className="w-8 h-px bg-primary-foreground/50"></span>
              How It Works
              <span className="w-8 h-px bg-primary-foreground/50"></span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-balance">
              Getting Started is Easy
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((step, index) => (
              <div key={step.title} className="relative flex flex-col items-center text-center">
                <div className="text-5xl font-serif font-bold text-primary-foreground/20 mb-4">
                  {step.step}
                </div>
                <div className="w-14 h-14 rounded-full bg-primary-foreground/10 flex items-center justify-center mb-4">
                  <step.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-primary-foreground/80 leading-relaxed">{step.description}</p>
                {index < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-[60%] w-[80%] border-t-2 border-dashed border-primary-foreground/20"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-card py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-primary text-sm font-medium mb-4">
              <span className="w-8 h-px bg-primary"></span>
              Testimonials
              <span className="w-8 h-px bg-primary"></span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground text-balance">
              What Families Say About Us
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.author} className="bg-secondary/30 border-border">
                <CardContent className="p-8">
                  <Quote className="h-10 w-10 text-primary/30 mb-4" />
                  <p className="text-foreground leading-relaxed mb-6 text-lg">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full overflow-hidden">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.author}
                        width={56}
                        height={56}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary/70 to-accent/70 py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-primary-foreground mb-6 text-balance">
            Let Us Help Your Loved One Live Safely at Home
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
            Contact us today to schedule a free consultation and learn how DivineCare can provide the compassionate care your family deserves.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">Book Appointment</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
              <a href="tel:404-399-1294" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Call Us Now
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
