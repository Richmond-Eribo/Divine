import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Heart,
  Users,
  Pill,
  UtensilsCrossed,
  Car,
  Activity,
  ShowerHead,
  Shirt,
  MessageCircle,
  Calendar,
  Home,
  Sparkles,
  Phone
} from "lucide-react"

export const metadata: Metadata = {
  title: "Our Services | DivineCare LLC",
  description: "Explore our comprehensive home care services including companion care, personal care assistance, medication reminders, meal preparation, and more."
}

const services = [
  {
    id: "companion-care",
    icon: Heart,
    title: "Companion Care",
    description: "Meaningful companionship and emotional support for your loved ones.",
    features: [
      "Friendly conversation and social interaction",
      "Accompaniment to social activities and events",
      "Reading and engaging in hobbies together",
      "Emotional support and active listening",
      "Light housekeeping assistance"
    ]
  },
  {
    id: "personal-care",
    icon: Users,
    title: "Personal Care Assistance",
    description: "Dignified assistance with daily living activities.",
    features: [
      "Bathing and grooming assistance",
      "Dressing and undressing support",
      "Toileting and incontinence care",
      "Oral hygiene and dental care",
      "Skin and hair care"
    ]
  },
  {
    id: "medication",
    icon: Pill,
    title: "Medication Reminders",
    description: "Timely medication management to ensure health and safety.",
    features: [
      "Medication schedule management",
      "Reminders for prescription medications",
      "Monitoring for side effects",
      "Communication with healthcare providers",
      "Prescription pickup assistance"
    ]
  },
  {
    id: "meal-preparation",
    icon: UtensilsCrossed,
    title: "Meal Preparation",
    description: "Nutritious meals prepared according to dietary needs and preferences.",
    features: [
      "Meal planning and grocery shopping",
      "Cooking nutritious, balanced meals",
      "Special diet accommodations",
      "Feeding assistance if needed",
      "Kitchen cleanup and organization"
    ]
  },
  {
    id: "transportation",
    icon: Car,
    title: "Transportation Assistance",
    description: "Safe and reliable transportation for appointments and errands.",
    features: [
      "Medical appointment transportation",
      "Grocery shopping trips",
      "Social outing transportation",
      "Errands and banking assistance",
      "Safe vehicle assistance and support"
    ]
  },
  {
    id: "mobility",
    icon: Activity,
    title: "Mobility Support",
    description: "Help with movement and physical activities to maintain independence.",
    features: [
      "Walking and exercise assistance",
      "Transfer support (bed, chair, wheelchair)",
      "Fall prevention strategies",
      "Range of motion exercises",
      "Positioning and repositioning"
    ]
  },
  {
    id: "hygiene",
    icon: ShowerHead,
    title: "Hygiene Assistance",
    description: "Maintaining personal hygiene for health and comfort.",
    features: [
      "Bathing and showering assistance",
      "Hair washing and styling",
      "Nail care and grooming",
      "Oral care assistance",
      "Skin care routines"
    ]
  },
  {
    id: "laundry",
    icon: Shirt,
    title: "Laundry & Light Housekeeping",
    description: "Keeping the home clean and comfortable.",
    features: [
      "Laundry washing and folding",
      "Ironing and organizing clothes",
      "Light dusting and vacuuming",
      "Changing bed linens",
      "Organizing living spaces"
    ]
  },
  {
    id: "respite",
    icon: Calendar,
    title: "Respite Care",
    description: "Temporary relief for family caregivers.",
    features: [
      "Short-term care coverage",
      "Overnight care options",
      "Weekend and holiday coverage",
      "Emergency backup care",
      "Vacation coverage for families"
    ]
  }
]

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary via-background to-muted py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-primary text-sm font-medium mb-4">
                <span className="w-8 h-px bg-primary"></span>
                Our Services
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-6 text-balance">
                Comprehensive Home Care Services
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                DivineCare LLC offers a wide range of home care services designed to support your loved ones in maintaining their independence, dignity, and quality of life. Our professional caregivers are trained to provide compassionate care tailored to individual needs.
              </p>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/nurse-measuring-patient-blood-pressure-fZYqeUhmQCt6rude3D12q2U6YC6mKB.jpg"
                  alt="Healthcare professional measuring patient blood pressure"
                  width={600}
                  height={400}
                  className="object-cover w-full h-[350px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="bg-card py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-12">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className={`scroll-mt-24 ${index !== 0 ? "pt-12 border-t border-border" : ""}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                  <div className="lg:col-span-1">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <service.icon className="h-7 w-7 text-primary" />
                      </div>
                      <div>
                        <h2 className="font-serif text-2xl font-semibold text-foreground mb-2">
                          {service.title}
                        </h2>
                        <p className="text-muted-foreground">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="lg:col-span-2">
                    <Card className="bg-secondary/30 border-border">
                      <CardContent className="p-6">
                        <h3 className="font-semibold text-foreground mb-4">What's Included:</h3>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {service.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-2">
                              <Sparkles className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                              <span className="text-muted-foreground">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-primary-foreground mb-4 text-balance">
            Ready to Get Started?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Contact us today to schedule a free consultation and learn how our services can help your loved one.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">Book Consultation</Link>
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
