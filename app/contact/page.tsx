"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle
} from "lucide-react"

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    value: "404-399-1294",
    href: "tel:404-399-1294",
    description: "Available 24/7 for emergencies"
  },
  {
    icon: Mail,
    title: "Email",
    value: "info@divinecarellc.com",
    href: "mailto:info@divinecarellc.com",
    description: "We respond within 24 hours"
  },
  {
    icon: MapPin,
    title: "Address",
    value: "325 Riverside Pkwy, Apt 3J",
    secondLine: "Austell, GA 30168",
    href: "https://maps.google.com/?q=325+Riverside+Pkwy+Austell+GA+30168",
    description: "Serving the Atlanta Metro Area"
  },
  {
    icon: Clock,
    title: "Office Hours",
    value: "Mon - Fri: 8AM - 6PM",
    secondLine: "Sat: 9AM - 2PM",
    description: "Care available 24/7"
  }
]

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    setIsSubmitting(false)
    setFormSubmitted(true)
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary via-background to-muted py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-primary text-sm font-medium mb-4">
              <span className="w-8 h-px bg-primary"></span>
              Contact Us
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-6 text-balance">
              Get in Touch With Us
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We're here to answer your questions and help you find the right care solution for your loved one. Reach out today for a free consultation.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="bg-card py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info) => (
              <Card key={info.title} className="bg-secondary/30 border-border">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <info.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{info.title}</h3>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-primary hover:underline font-medium"
                          target={info.href.startsWith("http") ? "_blank" : undefined}
                          rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-foreground font-medium">{info.value}</p>
                      )}
                      {info.secondLine && (
                        <p className="text-foreground font-medium">{info.secondLine}</p>
                      )}
                      <p className="text-sm text-muted-foreground mt-1">{info.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="bg-card py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-6">
                Send Us a Message
              </h2>
              
              {formSubmitted ? (
                <Card className="bg-primary/5 border-primary/20">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold text-xl text-foreground mb-2">
                      Thank You!
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Your message has been received. We'll get back to you within 24 hours.
                    </p>
                    <Button onClick={() => setFormSubmitted(false)}>
                      Send Another Message
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <Card className="bg-secondary/30 border-border">
                  <CardContent className="p-6">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-2">
                          <Label htmlFor="firstName">First Name</Label>
                          <Input
                            id="firstName"
                            name="firstName"
                            placeholder="John"
                            required
                            className="bg-background"
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input
                            id="lastName"
                            name="lastName"
                            placeholder="Doe"
                            required
                            className="bg-background"
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-2">
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="john@example.com"
                            required
                            className="bg-background"
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            placeholder="(404) 555-0123"
                            required
                            className="bg-background"
                          />
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="subject">Subject</Label>
                        <Input
                          id="subject"
                          name="subject"
                          placeholder="How can we help you?"
                          required
                          className="bg-background"
                        />
                      </div>
                      
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea
                          id="message"
                          name="message"
                          placeholder="Tell us about your care needs..."
                          rows={5}
                          required
                          className="bg-background resize-none"
                        />
                      </div>
                      
                      <Button type="submit" size="lg" disabled={isSubmitting}>
                        {isSubmitting ? (
                          "Sending..."
                        ) : (
                          <>
                            <Send className="h-4 w-4 mr-2" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Map */}
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-6">
                Our Location
              </h2>
              <Card className="bg-secondary/30 border-border overflow-hidden h-[500px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3318.7551231896347!2d-84.63571682426877!3d33.82372052891391!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88f51e8f8b8f8b8f%3A0x8f8f8f8f8f8f8f8f!2s325%20Riverside%20Pkwy%2C%20Austell%2C%20GA%2030168!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="DivineCare LLC Location"
                  className="grayscale hover:grayscale-0 transition-all duration-300"
                />
              </Card>
              <div className="mt-6 p-4 bg-secondary/50 rounded-xl">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">DivineCare LLC</p>
                    <p className="text-muted-foreground">325 Riverside Pkwy, Apt 3J</p>
                    <p className="text-muted-foreground">Austell, GA 30168</p>
                    <a
                      href="https://maps.google.com/?q=325+Riverside+Pkwy+Austell+GA+30168"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline text-sm mt-2 inline-block"
                    >
                      Get Directions
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-primary-foreground mb-4 text-balance">
            Prefer to Speak With Someone Directly?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Our team is available to answer your questions and discuss your care needs. Call us today for a free consultation.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <a href="tel:404-399-1294" className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              Call 404-399-1294
            </a>
          </Button>
        </div>
      </section>
    </div>
  )
}
