'use client'

import Link from 'next/link'
import { Building2, Laptop, ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background with Mesh Gradient */}
      <div className="absolute inset-0 gradient-mesh" />
      
      {/* Animated Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-chart-5/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }} />

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-6xl mx-auto">
          {/* Main Heading */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8 animate-glow">
              <Sparkles size={16} className="text-accent" />
              <span className="text-sm font-medium">L'Excellence à Votre Service</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold mb-8 leading-tight">
              <span className="block">Bienvenue chez</span>
              <span className="block text-gradient">Stay Bliss</span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-foreground/70 mb-12 leading-relaxed max-w-4xl mx-auto font-light">
              Votre partenaire de confiance pour la gestion immobilière de luxe et les solutions informatiques innovantes
            </p>
          </div>

          {/* Pole Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Conciergerie Pole */}
            <Link href="#conciergerie" className="group">
              <div className="relative overflow-hidden rounded-3xl glass-card p-8 hover:scale-105 transition-all duration-500 hover:shadow-premium-lg border-2 border-transparent hover:border-accent/50">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent" />
                </div>

                {/* Logo */}
                <div className="relative -mb-8">
                  <div className="w-96 h-96 mx-auto group-hover:scale-110 transition-transform duration-500">
                    <img 
                      src="/images/logo-concierge.png"
                      alt="Stay Bliss Concierge Agency Logo"
                      className="w-full h-full object-contain drop-shadow-2xl"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="relative text-center -mt-4">
                  <h3 className="text-3xl font-bold mb-4 group-hover:text-gradient transition-all duration-300">
                    Pôle Conciergerie
                  </h3>
                  <p className="text-foreground/70 text-base leading-relaxed mb-6">
                    Gestion complète et premium de vos biens en location journalière avec des packs adaptés à vos ambitions
                  </p>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center justify-center gap-2 text-sm text-foreground/60">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      <span>Gestion de A à Z</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-sm text-foreground/60">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      <span>Revenus optimisés</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-sm text-foreground/60">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      <span>Service premium 24/7</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="inline-flex items-center gap-2 text-accent font-semibold group-hover:gap-4 transition-all duration-300">
                    <span>Découvrir nos packs</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>

            {/* IT Solutions Pole */}
            <Link href="#it-solutions" className="group">
              <div className="relative overflow-hidden rounded-3xl glass-card p-8 hover:scale-105 transition-all duration-500 hover:shadow-premium-lg border-2 border-transparent hover:border-accent/50">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-br from-chart-2/10 to-transparent" />
                </div>

                {/* Logo */}
                <div className="relative -mb-8">
                  <div className="w-96 h-96 mx-auto group-hover:scale-110 transition-transform duration-500">
                    <img 
                      src="/images/logo-it.png"
                      alt="Stay Bliss IT Solutions Logo"
                      className="w-full h-full object-contain drop-shadow-2xl"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="relative text-center -mt-4">
                  <h3 className="text-3xl font-bold mb-4 group-hover:text-gradient transition-all duration-300">
                    Pôle IT Solutions
                  </h3>
                  <p className="text-foreground/70 text-base leading-relaxed mb-6">
                    Technologies de pointe : ERP, Infrastructure, Sécurité, Digitalisation et Design pour transformer votre entreprise
                  </p>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center justify-center gap-2 text-sm text-foreground/60">
                      <div className="w-1.5 h-1.5 rounded-full bg-chart-2" />
                      <span>ERP SAP & Odoo</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-sm text-foreground/60">
                      <div className="w-1.5 h-1.5 rounded-full bg-chart-2" />
                      <span>Solutions sur mesure</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-sm text-foreground/60">
                      <div className="w-1.5 h-1.5 rounded-full bg-chart-2" />
                      <span>Support technique expert</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="inline-flex items-center gap-2 text-chart-2 font-semibold group-hover:gap-4 transition-all duration-300">
                    <span>Explorer nos services</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white px-8 py-6 text-base rounded-full shadow-premium hover:shadow-premium-lg transition-all duration-300">
              <Link href="#contact" className="inline-flex items-center gap-2">
                <span>Demander un devis gratuit</span>
                <ArrowRight size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-foreground/30 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}
