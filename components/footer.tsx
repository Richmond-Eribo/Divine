import Link from "next/link"
import { Phone, MapPin, Mail } from "lucide-react"

const navigation = {
  services: [
    { name: "Companion Care", href: "/services#companion-care" },
    { name: "Personal Care", href: "/services#personal-care" },
    { name: "Medication Reminders", href: "/services#medication" },
    { name: "Transportation", href: "/services#transportation" },
  ],
  company: [
    { name: "About Us", href: "/#about" },
    { name: "Patient Care", href: "/patient-care" },
    { name: "Availability", href: "/availability" },
    { name: "Contact", href: "/contact" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Full%20logo-LlCFw5RQR7xO9FVRYCvT4D7NBvLWpT.svg"
                alt="DivineCare LLC"
                className="h-10 w-auto brightness-0 invert"
              />
            </Link>
            <p className="mt-4 text-sm text-background/70 leading-relaxed">
              Providing compassionate, personalized home care services that promote independence, dignity, and quality of life.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Services</h3>
            <ul role="list" className="mt-4 flex flex-col gap-3">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Company</h3>
            <ul role="list" className="mt-4 flex flex-col gap-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Contact Us</h3>
            <ul role="list" className="mt-4 flex flex-col gap-3">
              <li>
                <a
                  href="tel:404-399-1294"
                  className="flex items-center gap-2 text-sm text-background/70 hover:text-background transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  404-399-1294
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@divinecarellc.com"
                  className="flex items-center gap-2 text-sm text-background/70 hover:text-background transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  info@divinecarellc.com
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 text-sm text-background/70">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>325 Riverside Pkwy<br />Austell GA 30168, Apt 3J</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/10">
          <p className="text-center text-sm text-background/50">
            &copy; {new Date().getFullYear()} DivineCare LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
