'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, Home, Key, Sparkles, TrendingUp, Users, Shield, Clock, Star } from 'lucide-react'
import Link from 'next/link'

export default function ConciergeriePage() {
  const packs = [
    {
      name: "Starter",
      price: "15%",
      description: "Idéal pour débuter dans la location courte durée",
      features: [
        "Gestion des réservations",
        "Accueil des voyageurs",
        "Ménage après chaque séjour",
        "Photos professionnelles",
        "Mise en ligne sur les plateformes",
        "Support client 7j/7"
      ],
      color: "blue",
      popular: false
    },
    {
      name: "Premium",
      price: "20%",
      description: "Le meilleur rapport service-prix pour propriétaires exigeants",
      features: [
        "Tous les services Starter",
        "Linge de maison premium fourni",
        "Produits d'accueil haut de gamme",
        "Conciergerie 24/7",
        "Optimisation tarifaire dynamique",
        "Gestion des avis et réputation",
        "Maintenance préventive",
        "Reporting mensuel détaillé"
      ],
      color: "indigo",
      popular: true
    },
    {
      name: "Prestige",
      price: "25%",
      description: "Service haut de gamme pour biens d'exception",
      features: [
        "Tous les services Premium",
        "Coordination travaux et rénovations",
        "Services personnalisés sur demande",
        "Welcome basket personnalisé",
        "Photographe et vidéaste professionnel",
        "Marketing digital avancé",
        "Gestionnaire dédié",
        "Assurance responsabilité civile incluse",
        "Check-in/out flexible"
      ],
      color: "purple",
      popular: false
    }
  ]

  const services = [
    {
      icon: Key,
      title: "Gestion complète",
      description: "De la mise en ligne à la restitution des clés, nous gérons tout"
    },
    {
      icon: Sparkles,
      title: "Entretien premium",
      description: "Ménage professionnel et maintenance régulière de qualité"
    },
    {
      icon: TrendingUp,
      title: "Optimisation revenus",
      description: "Prix dynamiques pour maximiser votre rentabilité locative"
    },
    {
      icon: Users,
      title: "Accueil personnalisé",
      description: "Check-in/out soigné et assistance 24/7 pour vos hôtes"
    },
    {
      icon: Shield,
      title: "Sécurité & Protection",
      description: "Vérification des voyageurs et assurance responsabilité"
    },
    {
      icon: Clock,
      title: "Disponibilité totale",
      description: "Service conciergerie disponible jour et nuit"
    }
  ]

  const properties = [
    {
      title: "Studio Moderne Centre-ville",
      location: "Paris 10ème",
      capacity: "2 voyageurs",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/8a549ec2-0fd7-4754-800f-57b39db45c59.png"
    },
    {
      title: "Appartement Familial",
      location: "Lyon 6ème",
      capacity: "4 voyageurs",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/6c41ffe2-0556-458c-b04a-ed90b930d1e9.png"
    },
    {
      title: "Loft de Luxe",
      location: "Marseille Vieux-Port",
      capacity: "6 voyageurs",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/c15db9ce-1686-49c9-bec0-c7eeff31fcea.png"
    },
    {
      title: "Villa avec Piscine",
      location: "Nice",
      capacity: "8 voyageurs",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/29a1bd81-bfea-475d-a126-66a24b00eeec.png"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-white/20 text-white border-white/30">
              Pôle Conciergerie
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Confiez-nous votre bien, nous maximisons vos revenus
            </h1>
            <p className="text-xl text-blue-100 mb-8 text-pretty">
              Gestion complète de vos locations courte durée avec un service premium. Profitez de votre investissement sans contrainte.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#packs">
                <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-50 w-full sm:w-auto">
                  Découvrir nos packs
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 w-full sm:w-auto bg-transparent">
                  Nous contacter
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nos Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Une gamme complète de services pour gérer votre bien en toute sérénité
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card key={index} className="border-2 hover:border-blue-300 transition-all hover:shadow-lg">
                <CardHeader>
                  <Icon className="h-10 w-10 text-blue-600 mb-3" />
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Packs */}
      <section id="packs" className="bg-slate-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nos Packs Conciergerie</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Choisissez la formule adaptée à vos besoins et à votre bien
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packs.map((pack, index) => (
              <Card 
                key={index} 
                className={`relative ${pack.popular ? 'border-indigo-500 border-2 shadow-xl' : 'border-2'}`}
              >
                {pack.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="bg-indigo-600 text-white">
                      <Star className="h-3 w-3 mr-1" />
                      Plus populaire
                    </Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-6">
                  <CardTitle className="text-2xl mb-2">{pack.name}</CardTitle>
                  <div className="text-4xl font-bold text-blue-600 mb-2">{pack.price}</div>
                  <CardDescription className="text-sm">
                    de commission sur vos revenus
                  </CardDescription>
                  <p className="text-sm text-muted-foreground mt-3">{pack.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {pack.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className="block">
                    <Button 
                      className={`w-full ${pack.popular ? 'bg-indigo-600 hover:bg-indigo-700' : ''}`}
                    >
                      Choisir ce pack
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Propriétés gérées */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Propriétés gérées</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Découvrez quelques-uns des biens que nous gérons avec succès
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {properties.map((property, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
              <img 
                src={property.image || "/placeholder.svg"}
                alt={`${property.title} located in ${property.location}`}
                className="w-full h-48 object-cover"
              />
              <CardHeader>
                <CardTitle className="text-lg">{property.title}</CardTitle>
                <CardDescription>
                  <div className="flex items-center gap-1 text-sm">
                    <Home className="h-4 w-4" />
                    {property.location}
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  {property.capacity}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Prêt à maximiser vos revenus locatifs ?
          </h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto text-pretty">
            Rejoignez les propriétaires qui nous font confiance et profitez d'un service premium
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-50 w-full sm:w-auto">
                Demander une estimation
              </Button>
            </Link>
            <Link href="/temoignages">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 w-full sm:w-auto bg-transparent">
                Lire les témoignages
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
