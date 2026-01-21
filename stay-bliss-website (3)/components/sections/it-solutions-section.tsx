'use client'

import { Code, Smartphone, Cloud, Database, Search, Palette } from 'lucide-react'
import { ITPortfolioDisplay } from '@/components/it/it-portfolio-display'
import { QuoteGenerator } from '@/components/it/quote-generator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function ITSolutionsSection() {
  const services = [
    {
      icon: Database,
      title: 'ERP : SAP & Odoo',
      description: 'Mise en place et personnalisation de solutions ERP pour optimiser vos processus métier.',
    },
    {
      icon: Cloud,
      title: 'Infrastructure',
      description: 'Gestion réseau, serveurs et matériel informatique pour une performance optimale.',
    },
    {
      icon: Code,
      title: 'Sécurité',
      description: 'Firewall, antivirus et solutions de cybersécurité pour protéger vos données.',
    },
    {
      icon: Smartphone,
      title: 'Digitalisation',
      description: 'Applications web/mobile et solutions SaaS sur mesure pour votre entreprise.',
    },
    {
      icon: Search,
      title: 'GED & SharePoint',
      description: 'Gestion électronique de documents et collaboration avec SharePoint.',
    },
    {
      icon: Palette,
      title: 'UX/UI Design',
      description: 'Conception d\'interfaces intuitives et expériences utilisateur exceptionnelles.',
    },
  ]

  return (
    <section id="it-solutions" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-6 text-balance">
            Solutions <span className="text-accent">IT</span> Professionnelles
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            De l'idée à la réalisation : notre équipe d'experts transforme vos projets digitaux en succès
          </p>
        </div>

        <div className="mb-16">
          <div className="relative aspect-video rounded-xl overflow-hidden">
            <img
              src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/e62d8183-b1f9-4238-ad86-47a27fb061cb.png"
              alt="Professional IT development team working on modern technology projects with multiple screens and innovative digital solutions"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card p-6 rounded-lg border border-border hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <service.icon className="text-accent" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        <Tabs defaultValue="portfolio" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="portfolio">Portfolio & Références</TabsTrigger>
            <TabsTrigger value="quote">Devis Rapide</TabsTrigger>
          </TabsList>

          <TabsContent value="portfolio">
            <ITPortfolioDisplay />
          </TabsContent>

          <TabsContent value="quote">
            <QuoteGenerator />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
