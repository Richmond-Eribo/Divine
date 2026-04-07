import { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Clock,
  Calendar,
  Sun,
  Moon,
  Phone,
  CheckCircle,
  MapPin,
  Shield
} from "lucide-react"

export const metadata: Metadata = {
  title: "Service Availability | DivineCare LLC",
  description: "Learn about our flexible scheduling options and 24/7 support availability. We're here when you need us most."
}

const scheduleOptions = [
  {
    icon: Sun,
    title: "Daytime Care",
    hours: "6:00 AM - 6:00 PM",
    description: "Comprehensive care during daytime hours, including meals, activities, and personal care assistance."
  },
  {
    icon: Moon,
    title: "Evening & Overnight Care",
    hours: "6:00 PM - 6:00 AM",
    description: "Peaceful overnight support ensuring safety and comfort through the night."
  },
  {
    icon: Clock,
    title: "24-Hour Care",
    hours: "Around the Clock",
    description: "Continuous care coverage with caregivers available throughout the day and night."
  },
  {
    icon: Calendar,
    title: "Flexible Scheduling",
    hours: "Customized Hours",
    description: "Care schedules tailored to your specific needs, from a few hours to full-time support."
  }
]

const features = [
  "No minimum hour requirements",
  "Same-day service availability for emergencies",
  "Weekend and holiday coverage",
  "Backup caregiver availability",
  "Easy schedule modifications",
  "Consistent caregiver assignments"
]

const serviceAreas = [
  "Austell",
  "Mableton",
  "Smyrna",
  "Marietta",
  "Powder Springs",
  "Douglasville",
  "Lithia Springs",
  "Atlanta Metro Area"
]

export default function AvailabilityPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary via-background to-muted py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-primary text-sm font-medium mb-4">
              <span className="w-8 h-px bg-primary"></span>
              Availability
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-6 text-balance">
              Flexible Scheduling & 24/7 Support
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              At DivineCare LLC, we understand that care needs don't follow a 9-to-5 schedule. That's why we offer flexible scheduling options and round-the-clock support to ensure your loved one receives care when they need it most.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild>
                <Link href="/contact">Schedule a Consultation</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="tel:404-399-1294" className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Call 24/7
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule Options */}
      <section className="bg-card py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-primary text-sm font-medium mb-4">
              <span className="w-8 h-px bg-primary"></span>
              Care Options
              <span className="w-8 h-px bg-primary"></span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground text-balance">
              Care When You Need It
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {scheduleOptions.map((option) => (
              <Card key={option.title} className="bg-secondary/30 border-border hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <option.icon className="h-7 w-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-foreground mb-1">{option.title}</h3>
                      <p className="text-primary font-medium text-sm mb-2">{option.hours}</p>
                      <p className="text-muted-foreground text-sm leading-relaxed">{option.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Flexibility Features */}
      <section className="bg-secondary/50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-primary text-sm font-medium mb-4">
                <span className="w-8 h-px bg-primary"></span>
                Our Flexibility
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-6 text-balance">
                Scheduling That Works for You
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                We believe care should adapt to your life, not the other way around. Our flexible scheduling options ensure you get exactly the support you need, when you need it.
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Emergency Support</h3>
                  <p className="text-sm text-muted-foreground">Available 24/7</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Life is unpredictable. When emergencies arise, our team is ready to provide immediate support. Call us anytime, day or night.
              </p>
              <Button className="w-full" size="lg" asChild>
                <a href="tel:404-399-1294" className="flex items-center justify-center gap-2">
                  <Phone className="h-4 w-4" />
                  404-399-1294
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="bg-card py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-primary text-sm font-medium mb-4">
              <span className="w-8 h-px bg-primary"></span>
              Service Area
              <span className="w-8 h-px bg-primary"></span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground text-balance">
              Areas We Serve
            </h2>
            <p className="mt-4 text-muted-foreground">
              DivineCare LLC proudly serves the greater Atlanta metropolitan area, including:
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {serviceAreas.map((area) => (
              <div key={area} className="flex items-center gap-2 bg-secondary/50 rounded-lg p-4">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span className="text-foreground font-medium">{area}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-muted-foreground mt-8">
            Don't see your area? Contact us to check availability in your location.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-primary-foreground mb-4 text-balance">
            Ready to Get Started?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your scheduling needs and find the perfect care solution for your loved one.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">Contact Us</Link>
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
