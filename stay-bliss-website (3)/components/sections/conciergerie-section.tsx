'use client'

import { Check, X, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

interface Property {
  id: string
  name: string
  address: string
  city: string
  type: string
  rooms: string
  surface: string
  price: string
  description: string
  pack: string
  image: string
}

export function ConciergerieSection() {
  const [properties, setProperties] = useState<Property[]>([])
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null)
  const [lightboxImage, setLightboxImage] = useState<string | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem('conciergerie_properties')
    if (stored) {
      const parsed = JSON.parse(stored)
      setProperties(parsed)
    }
  }, [])
  const packs = [
    {
      name: 'Pack 20%',
      commission: '20%',
      description: 'Solution idéale pour démarrer dans la location journalière',
      features: [
        'Gestion des annonces sur plateformes',
        'Communication avec les voyageurs',
        'Calendrier synchronisé multi-plateformes',
        'Check-in / Check-out personnalisé',
        'Ménage professionnel après chaque séjour',
        'Commission de 20% sur revenus locatifs',
      ],
      popular: false,
    },
    {
      name: 'Pack 25%',
      commission: '25%',
      description: 'La solution complète pour maximiser vos revenus',
      features: [
        'Tous les services du Pack 20%',
        'Optimisation dynamique des tarifs',
        'Photos professionnelles HD',
        'Linge de maison premium fourni',
        'Produits d\'accueil haut de gamme',
        'Maintenance & petites réparations',
        'Rapport mensuel détaillé des performances',
        'Commission de 25% sur revenus locatifs',
      ],
      popular: true,
    },
    {
      name: 'Pack 30%',
      commission: '30%',
      description: 'Service excellence avec conciergerie premium 24/7',
      features: [
        'Tous les services du Pack 25%',
        'Conciergerie disponible 24h/24 - 7j/7',
        'Service de bagagerie et stockage',
        'Expériences locales sur mesure',
        'Réapprovisionnement automatique',
        'Assurance tous risques incluse',
        'Assistance juridique dédiée',
        'Gestionnaire de compte personnel',
        'Commission de 30% sur revenus locatifs',
      ],
      popular: false,
    },
  ]

  return (
    <section id="conciergerie" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-6 text-balance">
            Nos Packs <span className="text-accent">Conciergerie</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Confiez-nous la gestion de vos biens et profitez de revenus optimisés sans les contraintes
          </p>
        </div>

        {/* Nos Biens en Gestion */}
        {properties.length > 0 && (
          <div className="mb-16">
            <h3 className="text-2xl font-bold mb-8 text-center">Nos Biens en Gestion</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map((property) => (
                <Card 
                  key={property.id} 
                  className="overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                  onClick={() => setSelectedProperty(property)}
                >
                  <div className="relative aspect-video">
                    <img
                      src={property.image || 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/71c06aa1-ed56-425d-ab36-95ce068fbc4f.png'}
                      alt={property.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="line-clamp-1">{property.name}</CardTitle>
                    <CardDescription className="line-clamp-1">
                      {property.city} • {property.type}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
                      {property.rooms && (
                        <div className="text-center">
                          <div className="font-semibold text-accent">{property.rooms}</div>
                          <div className="text-xs text-muted-foreground">Pièces</div>
                        </div>
                      )}
                      {property.surface && (
                        <div className="text-center">
                          <div className="font-semibold text-accent">{property.surface}</div>
                          <div className="text-xs text-muted-foreground">Surface m²</div>
                        </div>
                      )}
                    </div>
                    {property.price && (
                      <div className="text-lg font-bold text-accent mb-2">{property.price} DHS/nuit</div>
                    )}
                    {property.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2">{property.description}</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Photos d'exemple si aucun bien */}
        {properties.length === 0 && (
          <div className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="relative aspect-square rounded-xl overflow-hidden">
                <img
                  src="/images/property-1.jpg"
                  alt="Modern apartment interior with glass partition and stylish kitchen"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="relative aspect-square rounded-xl overflow-hidden">
                <img
                  src="/images/property-2.jpg"
                  alt="Luxury outdoor terrace with lake view and comfortable seating"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="relative aspect-square rounded-xl overflow-hidden">
                <img
                  src="/images/property-3.jpg"
                  alt="Bright modern living room with workspace and large windows"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="relative aspect-square rounded-xl overflow-hidden">
                <img
                  src="/images/property-4.jpg"
                  alt="Minimalist apartment with balcony and warm neutral tones"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* Image Lightbox */}
        <Dialog open={!!lightboxImage} onOpenChange={() => setLightboxImage(null)}>
          <DialogContent className="max-w-7xl p-0 bg-black/95">
            <div className="relative w-full h-[90vh] flex items-center justify-center">
              <img
                src={lightboxImage || ''}
                alt="Image agrandie"
                className="max-w-full max-h-full object-contain"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 text-white hover:bg-white/20"
                onClick={() => setLightboxImage(null)}
              >
                <X size={24} />
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Property Details Modal */}
        <Dialog open={!!selectedProperty} onOpenChange={() => setSelectedProperty(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            {selectedProperty && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl">{selectedProperty.name}</DialogTitle>
                  <DialogDescription className="flex items-center gap-2">
                    <MapPin size={16} />
                    {selectedProperty.address}, {selectedProperty.city}
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-6">
                  <div 
                    className="aspect-video rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
                    onClick={(e) => {
                      e.stopPropagation()
                      setLightboxImage(selectedProperty.image)
                    }}
                  >
                    <img
                      src={selectedProperty.image || 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/19d6f74b-72b9-4973-b3fd-6496637f0619.png'}
                      alt={selectedProperty.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-muted/50 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-accent">{selectedProperty.type}</div>
                      <div className="text-sm text-muted-foreground">Type</div>
                    </div>
                    {selectedProperty.rooms && (
                      <div className="bg-muted/50 p-4 rounded-lg text-center">
                        <div className="text-2xl font-bold text-accent">{selectedProperty.rooms}</div>
                        <div className="text-sm text-muted-foreground">Pièces</div>
                      </div>
                    )}
                    {selectedProperty.surface && (
                      <div className="bg-muted/50 p-4 rounded-lg text-center">
                        <div className="text-2xl font-bold text-accent">{selectedProperty.surface}</div>
                        <div className="text-sm text-muted-foreground">Surface m²</div>
                      </div>
                    )}
                    {selectedProperty.price && (
                      <div className="bg-muted/50 p-4 rounded-lg text-center">
                        <div className="text-2xl font-bold text-accent">{selectedProperty.price}</div>
                        <div className="text-sm text-muted-foreground">DHS/nuit</div>
                      </div>
                    )}
                  </div>
                  {selectedProperty.description && (
                    <div>
                      <h3 className="font-semibold mb-2">Description</h3>
                      <p className="text-muted-foreground leading-relaxed">{selectedProperty.description}</p>
                    </div>
                  )}
                  {selectedProperty.pack && (
                    <div>
                      <h3 className="font-semibold mb-2">Pack de gestion</h3>
                      <div className="inline-block bg-accent/10 text-accent px-4 py-2 rounded-lg font-semibold">
                        {selectedProperty.pack}
                      </div>
                    </div>
                  )}
                  <div className="flex gap-4">
                    <Button asChild className="flex-1 bg-accent hover:bg-accent/90">
                      <Link href="#contact">Demander plus d'informations</Link>
                    </Button>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {packs.map((pack, index) => (
            <div
              key={index}
              className={`relative bg-card rounded-xl border-2 p-8 ${
                pack.popular ? 'border-accent shadow-xl scale-105' : 'border-border'
              }`}
            >
              {pack.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-semibold">
                  Le plus populaire
                </div>
              )}

              <h3 className="text-2xl font-bold mb-2">{pack.name}</h3>
              <p className="text-muted-foreground mb-6">{pack.description}</p>

              <div className="mb-6">
                <span className="text-5xl font-bold text-accent">{pack.commission}</span>
                <p className="text-sm text-muted-foreground mt-2">de commission sur vos revenus</p>
              </div>

              <ul className="space-y-3 mb-8">
                {pack.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-2">
                    <Check className="text-accent flex-shrink-0 mt-0.5" size={20} />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                asChild
                className={pack.popular ? 'w-full bg-accent hover:bg-accent/90' : 'w-full'}
                variant={pack.popular ? 'default' : 'outline'}
              >
                <Link href="#contact">Choisir ce pack</Link>
              </Button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-muted/50 p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-accent mb-2">47</div>
            <div className="text-sm text-muted-foreground">Biens gérés</div>
          </div>
          <div className="bg-muted/50 p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-accent mb-2">98%</div>
            <div className="text-sm text-muted-foreground">Taux de satisfaction</div>
          </div>
          <div className="bg-muted/50 p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-accent mb-2">+35%</div>
            <div className="text-sm text-muted-foreground">Revenus en moyenne</div>
          </div>
        </div>
      </div>
    </section>
  )
}
