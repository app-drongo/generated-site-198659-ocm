// Template-enhanced component (UNIQUE VERSION)
// Generated: 2025-08-20T17:33:00.139Z
// Section: services
// Category: services
// Template ID: services-c001
// Page: Solutions
// Component: Services

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Code2,
  CreditCard,
  Database,
  LineChart,
  BarChart3,
  Shield,
  Rocket,
  Globe,
  ArrowRight,
  Wallet,
  Building,
  Lock
} from "lucide-react"

export default function ServicesCardGrid() {
  const services = [
    {
      id: "payment-processing",
      title: "Payment Processing",
      description: "Seamless payment solutions with industry-leading security and transaction speeds.",
      icon: CreditCard,
      badge: "Popular",
      features: ["Real-time Processing", "Multi-currency Support", "Fraud Detection"],
      link: "/solutions/payment-processing"
    },
    {
      id: "core-banking",
      title: "Core Banking",
      description: "Robust core banking infrastructure that powers your financial operations with reliability.",
      icon: Building,
      features: ["Account Management", "Transaction Processing", "Regulatory Compliance"],
      link: "/solutions/core-banking"
    },
    {
      id: "data-analytics",
      title: "Financial Analytics",
      description: "Advanced analytics tools to transform your financial data into actionable insights.",
      icon: LineChart,
      badge: "New",
      features: ["Predictive Modeling", "Risk Assessment", "Custom Dashboards"],
      link: "/solutions/financial-analytics"
    },
    {
      id: "digital-wallets",
      title: "Digital Wallets",
      description: "Secure and intuitive digital wallet solutions for modern financial experiences.",
      icon: Wallet,
      features: ["Contactless Payments", "P2P Transfers", "Loyalty Integration"],
      link: "/solutions/digital-wallets"
    },
    {
      id: "kyc-verification",
      title: "KYC & Verification",
      description: "Streamlined identity verification solutions that maintain compliance while reducing friction.",
      icon: Shield,
      features: ["Biometric Verification", "Document Scanning", "AML Screening"],
      link: "/solutions/kyc-verification"
    },
    {
      id: "open-banking",
      title: "Open Banking APIs",
      description: "Comprehensive API suite enabling seamless integration with the financial ecosystem.",
      icon: Code2,
      badge: "Enterprise",
      features: ["Secure Endpoints", "Developer Portal", "Sandbox Environment"],
      link: "/solutions/open-banking"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Banking Solutions
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Financial Infrastructure
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Built for Innovation
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Modular banking solutions designed to help fintech startups and financial institutions 
            deliver exceptional digital experiences
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon
            
            return (
              <Card 
                key={service.id}
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    {service.badge && (
                      <Badge variant="secondary" className="text-xs">
                        {service.badge}
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative space-y-4">
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                  
                  {/* Features List */}
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-muted-foreground">
                        <div className="size-1.5 rounded-full bg-primary mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  {/* Learn More Link */}
                  <Button 
                    variant="ghost" 
                    className="w-full group/btn justify-between hover:bg-primary/10"
                    asChild
                  >
                    <a href={service.link}>
                      <span>Learn More</span>
                      <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" />
                    </a>
                  </Button>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300 pointer-events-none" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Looking for a custom banking solution?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">
              Schedule a Consultation
            </Button>
            <Button size="lg" variant="outline">
              View API Documentation
              <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}