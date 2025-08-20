// Template-enhanced component (UNIQUE VERSION)
// Generated: 2025-08-20T17:32:59.348Z
// Section: footer
// Category: footer
// Template ID: footer-c001
// Page: layout
// Component: Footer

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Github,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Heart,
  Shield,
  Lock,
  CreditCard,
  Code
} from "lucide-react"

export default function Footer() {
  const footerSections = [
    {
      title: "Banking Solutions",
      links: [
        { name: "Payment Processing", href: "/solutions/payments" },
        { name: "Card Issuing", href: "/solutions/cards" },
        { name: "KYC/AML Services", href: "/solutions/compliance" },
        { name: "Account Management", href: "/solutions/accounts" },
        { name: "Lending APIs", href: "/solutions/lending" },
        { name: "Treasury Services", href: "/solutions/treasury" }
      ]
    },
    {
      title: "Developers",
      links: [
        { name: "API Documentation", href: "/developers/docs" },
        { name: "SDKs & Libraries", href: "/developers/sdks" },
        { name: "Sandbox Environment", href: "/developers/sandbox" },
        { name: "API Status", href: "/developers/status" },
        { name: "Developer Forum", href: "/developers/forum" },
        { name: "Integration Guides", href: "/developers/guides" }
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About BankStack", href: "/company/about" },
        { name: "Careers", href: "/company/careers" },
        { name: "Press", href: "/company/press" },
        { name: "Partners", href: "/company/partners" },
        { name: "Blog", href: "/company/blog" },
        { name: "Contact", href: "/company/contact" }
      ]
    },
    {
      title: "Resources",
      links: [
        { name: "Compliance Center", href: "/resources/compliance" },
        { name: "Security", href: "/resources/security" },
        { name: "Case Studies", href: "/resources/case-studies" },
        { name: "Pricing", href: "/pricing" },
        { name: "Support Center", href: "/support" },
        { name: "Financial Education", href: "/resources/education" }
      ]
    }
  ]

  const socialLinks = [
    { name: "Twitter", icon: Twitter, href: "https://twitter.com/bankstack" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/company/bankstack" },
    { name: "GitHub", icon: Github, href: "https://github.com/bankstack" },
    { name: "Facebook", icon: Facebook, href: "https://facebook.com/bankstack" },
    { name: "Instagram", icon: Instagram, href: "https://instagram.com/bankstack" }
  ]

  return (
    <footer className="bg-background border-t border-border/50">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <div className="size-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center">
                  <span className="text-primary-foreground font-bold">B</span>
                </div>
                <span className="font-bold text-xl">BankStack</span>
              </Link>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Empowering fintech innovation with secure, compliant, and scalable banking infrastructure.
                Build the future of financial services on our platform.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="size-4 text-blue-500 flex-shrink-0" />
                <span className="text-muted-foreground">contact@bankstack.io</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="size-4 text-blue-500 flex-shrink-0" />
                <span className="text-muted-foreground">+1 (800) 555-BANK</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="size-4 text-blue-500 flex-shrink-0" />
                <span className="text-muted-foreground">Financial District, San Francisco, CA</span>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="space-y-3">
              <h4 className="font-semibold text-sm">Subscribe to Our Newsletter</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 px-3 py-2 text-sm border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
                <Button size="sm" className="px-3 bg-blue-600 hover:bg-blue-700">
                  <ArrowRight className="size-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Stay updated on fintech trends and BankStack features.
              </p>
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerSections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h4 className="font-semibold text-sm">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link 
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-blue-500 transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border/50 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>© 2024 BankStack. All rights reserved.</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline flex items-center gap-1">
                Secured with <Lock className="size-3 text-blue-500" /> bank-level encryption
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground mr-2">Connect with us:</span>
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <Link
                    key={index}
                    href={social.href}
                    aria-label={social.name}
                    className="size-8 rounded-md bg-muted hover:bg-blue-500/20 flex items-center justify-center transition-colors duration-200 group"
                  >
                    <Icon className="size-4 text-muted-foreground group-hover:text-blue-500 transition-colors" />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Additional Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-4 pt-4 border-t border-border/30">
            <Link href="/legal/privacy" className="text-xs text-muted-foreground hover:text-blue-500 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/legal/terms" className="text-xs text-muted-foreground hover:text-blue-500 transition-colors">
              Terms of Service
            </Link>
            <Link href="/legal/aml" className="text-xs text-muted-foreground hover:text-blue-500 transition-colors">
              AML Policy
            </Link>
            <Link href="/legal/security" className="text-xs text-muted-foreground hover:text-blue-500 transition-colors">
              Security
            </Link>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Shield className="size-3 text-green-500" />
              <span>FDIC Insured</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}