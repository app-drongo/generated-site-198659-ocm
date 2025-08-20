// Template-enhanced component (UNIQUE VERSION)
// Generated: 2025-08-20T17:32:59.454Z
// Section: hero
// Category: hero
// Template ID: hero-c001
// Page: Homepage
// Component: Hero

import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Star, Users, Zap, Shield, CreditCard, Database } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/20">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-20 left-20 size-72 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 size-96 bg-blue-300/20 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-32 lg:pb-28">
          {/* Badge */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-sm font-medium text-blue-600 dark:text-blue-400">
              <Zap className="size-4 mr-2" />
              New: Embedded Finance Solutions for Startups
              <ArrowRight className="ml-2 size-4" />
            </div>
          </div>

          {/* Main Content */}
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
              Banking Infrastructure
              <span className="block bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
                As A Service
              </span>
              For Modern Fintechs
            </h1>
            
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
              Launch financial products faster with our compliant, secure banking APIs. 
              From payments to card issuing, we provide the infrastructure so you can focus on innovation.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button size="lg" className="group text-base px-8 bg-blue-600 hover:bg-blue-700">
                Start Building Now
                <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline" className="group text-base px-8">
                <Play className="mr-2 size-5 transition-transform group-hover:scale-110" />
                Watch Platform Demo
              </Button>
            </div>

            {/* Social Proof */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <div className="size-8 rounded-full bg-gradient-to-br from-blue-600 to-blue-400 border-2 border-background" />
                  <div className="size-8 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-300 border-2 border-background" />
                  <div className="size-8 rounded-full bg-gradient-to-br from-sky-500 to-sky-300 border-2 border-background" />
                </div>
                <span className="ml-2">
                  <Users className="inline size-4 mr-1" />
                  500+ fintech partners
                </span>
              </div>
              
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-4 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="ml-2">4.9/5 on G2 Crowd</span>
              </div>
            </div>
          </div>

          {/* Hero Image/Mockup */}
          <div className="mt-16 relative">
            <div className="relative mx-auto max-w-4xl">
              <div className="rounded-2xl border bg-card p-2 shadow-2xl">
                <div className="rounded-xl bg-gradient-to-br from-muted/50 to-muted aspect-video flex items-center justify-center overflow-hidden">
                  <div className="relative w-full h-full bg-[#0A1929] flex items-center justify-center">
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-r from-blue-500/10 to-indigo-500/10"></div>
                      <div className="absolute bottom-0 left-0 w-1/3 top-12 bg-gradient-to-b from-blue-500/10 to-transparent"></div>
                      <div className="absolute top-12 right-0 w-2/3 bottom-0 bg-gradient-to-t from-indigo-500/10 to-transparent"></div>
                    </div>
                    <div className="relative z-10 flex items-center space-x-8">
                      <div className="flex flex-col items-center">
                        <CreditCard className="size-12 text-blue-400 mb-2" />
                        <span className="text-white text-sm">Card Issuing</span>
                      </div>
                      <div className="h-16 w-px bg-gradient-to-b from-transparent via-blue-400/30 to-transparent"></div>
                      <div className="flex flex-col items-center">
                        <Database className="size-12 text-blue-400 mb-2" />
                        <span className="text-white text-sm">Account Services</span>
                      </div>
                      <div className="h-16 w-px bg-gradient-to-b from-transparent via-blue-400/30 to-transparent"></div>
                      <div className="flex flex-col items-center">
                        <Shield className="size-12 text-blue-400 mb-2" />
                        <span className="text-white text-sm">Compliance</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 size-8 bg-blue-500 rounded-full animate-pulse" />
              <div className="absolute -bottom-4 -right-4 size-6 bg-indigo-500 rounded-full animate-pulse delay-1000" />
              <div className="absolute top-1/2 -right-8 size-4 bg-sky-500 rounded-full animate-pulse delay-500" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}