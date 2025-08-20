// Template-enhanced component (UNIQUE VERSION)
// Generated: 2025-08-20T17:33:01.238Z
// Section: page-header
// Category: page-header
// Template ID: page-header-c001
// Page: Security
// Component: PageHeaderSecurity

import { Badge } from "@/components/ui/badge"
import { Shield, Lock, FileCheck, ShieldCheck } from "lucide-react"

export default function PageHeaderWithDescription() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20">
      {/* Decorative Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 size-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 size-48 bg-accent/5 rounded-full blur-3xl" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative py-16 sm:py-20 lg:py-24 max-w-4xl">
          {/* Optional Badge */}
          <Badge variant="outline" className="mb-4 px-4 py-2 flex items-center gap-2">
            <Shield className="size-4" />
            Security & Compliance
          </Badge>
          
          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
            Enterprise-Grade Security for
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Financial Innovation
            </span>
          </h1>
          
          {/* Description */}
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-3xl">
            BankStack's infrastructure is built with bank-level security and regulatory compliance at its core. 
            Our platform meets the highest standards for data protection, fraud prevention, and financial regulations.
          </p>
          
          {/* Security Badges */}
          <div className="mt-8 flex flex-wrap gap-4">
            <div className="flex items-center gap-2 bg-background/80 backdrop-blur-sm border border-border/50 rounded-full px-4 py-2">
              <Lock className="size-4 text-primary" />
              <span className="text-sm font-medium">SOC 2 Type II</span>
            </div>
            <div className="flex items-center gap-2 bg-background/80 backdrop-blur-sm border border-border/50 rounded-full px-4 py-2">
              <ShieldCheck className="size-4 text-primary" />
              <span className="text-sm font-medium">PCI DSS Level 1</span>
            </div>
            <div className="flex items-center gap-2 bg-background/80 backdrop-blur-sm border border-border/50 rounded-full px-4 py-2">
              <FileCheck className="size-4 text-primary" />
              <span className="text-sm font-medium">GDPR Compliant</span>
            </div>
            <div className="flex items-center gap-2 bg-background/80 backdrop-blur-sm border border-border/50 rounded-full px-4 py-2">
              <Shield className="size-4 text-primary" />
              <span className="text-sm font-medium">ISO 27001</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}