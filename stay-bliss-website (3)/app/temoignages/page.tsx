'use client'

import React from "react"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'
import { Star, Plus, Quote } from 'lucide-react'

interface Testimonial {
  id: string
  name: string
  role: string
  company?: string
  service: 'conciergerie' | 'it'
  rating: number
  comment: string
  date: string
  verified: boolean
}

export default function TemoignagesPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const { toast } = useToast()

  // Load testimonials from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('stay-bliss-testimonials')
    if (stored) {
      setTestimonials(JSON.parse(stored))
    } else {
      // Default testimonials
      const defaultTestimonials: Testimonial[] = [
        {
          id: '1',
          name: 'Sophie Martin',
          role: 'Propriétaire',
          service: 'conciergerie',
          rating: 5,
          comment: 'Stay Bliss gère mes 3 appartements depuis 2 ans. Service impeccable, revenus optimisés et aucun souci ! Je recommande vivement leur professionnalisme.',
          date: '2024-01-15',
          verified: true
        },
        {
          id: '2',
          name: 'Pierre Dubois',
          role: 'CEO',
          company: 'StartupTech',
          service: 'it',
          rating: 5,
          comment: 'L\'équipe IT a développé notre plateforme en un temps record. Professionnalisme et expertise au rendez-vous. Dépassement de nos attentes !',
          date: '2024-02-20',
          verified: true
        },
        {
          id: '3',
          name: 'Marie Lambert',
          role: 'Investisseur',
          service: 'conciergerie',
          rating: 5,
          comment: 'Excellent retour sur investissement grâce à leur gestion proactive. Je recommande vivement ! Le service client est exceptionnel.',
          date: '2024-01-10',
          verified: true
        },
        {
          id: '4',
          name: 'Thomas Bernard',
          role: 'CTO',
          company: 'FinanceApp',
          service: 'it',
          rating: 5,
          comment: 'Migration cloud réussie sans interruption de service. Équipe compétente et réactive. Un partenaire de confiance pour tous nos projets IT.',
          date: '2024-02-05',
          verified: true
        },
        {
          id: '5',
          name: 'Claire Rousseau',
          role: 'Propriétaire',
          service: 'conciergerie',
          rating: 4,
          comment: 'Très bon service de conciergerie. Communication fluide et voyageurs toujours satisfaits. Quelques petits ajustements au début mais tout s\'est bien passé.',
          date: '2023-12-20',
          verified: true
        },
        {
          id: '6',
          name: 'Alexandre Chen',
          role: 'Founder',
          company: 'HealthTech Solutions',
          service: 'it',
          rating: 5,
          comment: 'Application mobile développée avec une qualité exceptionnelle. Respect des délais et budget. Une équipe à l\'écoute et innovante.',
          date: '2024-01-25',
          verified: true
        },
        {
          id: '7',
          name: 'Isabelle Moreau',
          role: 'Propriétaire',
          service: 'conciergerie',
          rating: 5,
          comment: 'Je peux enfin profiter de ma retraite sans me soucier de la gestion locative. Stay Bliss s\'occupe de tout ! Un vrai soulagement.',
          date: '2023-11-30',
          verified: true
        },
        {
          id: '8',
          name: 'Marc Lefebvre',
          role: 'Directeur IT',
          company: 'RetailGroup',
          service: 'it',
          rating: 5,
          comment: 'Refonte complète de notre infrastructure IT. Équipe professionnelle, solutions innovantes et accompagnement de qualité.',
          date: '2024-02-10',
          verified: true
        }
      ]
      setTestimonials(defaultTestimonials)
      localStorage.setItem('stay-bliss-testimonials', JSON.stringify(defaultTestimonials))
    }
  }, [])

  // Save testimonials to localStorage
  const saveTestimonials = (updatedTestimonials: Testimonial[]) => {
    setTestimonials(updatedTestimonials)
    localStorage.setItem('stay-bliss-testimonials', JSON.stringify(updatedTestimonials))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    
    const testimonial: Testimonial = {
      id: Date.now().toString(),
      name: formData.get('name') as string,
      role: formData.get('role') as string,
      company: formData.get('company') as string,
      service: formData.get('service') as 'conciergerie' | 'it',
      rating: parseInt(formData.get('rating') as string),
      comment: formData.get('comment') as string,
      date: new Date().toISOString().split('T')[0],
      verified: false
    }

    saveTestimonials([testimonial, ...testimonials])
    toast({ 
      title: 'Merci pour votre témoignage !',
      description: 'Il sera publié après vérification.'
    })

    setIsOpen(false)
    e.currentTarget.reset()
  }

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star 
            key={i} 
            className={`h-5 w-5 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
          />
        ))}
      </div>
    )
  }

  const calculateAverageRating = (service?: 'conciergerie' | 'it') => {
    const filtered = service 
      ? testimonials.filter(t => t.service === service)
      : testimonials
    
    if (filtered.length === 0) return 0
    
    const sum = filtered.reduce((acc, t) => acc + t.rating, 0)
    return (sum / filtered.length).toFixed(1)
  }

  const conciergerieTestimonials = testimonials.filter(t => t.service === 'conciergerie')
  const itTestimonials = testimonials.filter(t => t.service === 'it')

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge className="mb-4">Témoignages Clients</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Ils nous font confiance</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Découvrez les retours d'expérience de nos clients satisfaits
            </p>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-4xl font-bold text-blue-600">
                  {calculateAverageRating()}
                </CardTitle>
                <CardDescription>Note moyenne globale</CardDescription>
              </CardHeader>
              <CardContent className="flex justify-center">
                {renderStars(Math.round(parseFloat(calculateAverageRating())))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-4xl font-bold text-blue-600">
                  {calculateAverageRating('conciergerie')}
                </CardTitle>
                <CardDescription>Conciergerie</CardDescription>
              </CardHeader>
              <CardContent className="flex justify-center">
                {renderStars(Math.round(parseFloat(calculateAverageRating('conciergerie'))))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-4xl font-bold text-indigo-600">
                  {calculateAverageRating('it')}
                </CardTitle>
                <CardDescription>IT Solutions</CardDescription>
              </CardHeader>
              <CardContent className="flex justify-center">
                {renderStars(Math.round(parseFloat(calculateAverageRating('it'))))}
              </CardContent>
            </Card>
          </div>

          {/* Add Testimonial Button */}
          <div className="flex justify-center mb-8">
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <Button size="lg">
                  <Plus className="h-4 w-4 mr-2" />
                  Laisser un témoignage
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Partagez votre expérience</DialogTitle>
                  <DialogDescription>
                    Votre avis nous aide à améliorer nos services et à guider d'autres clients
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Nom complet *</Label>
                      <Input id="name" name="name" required placeholder="Jean Dupont" />
                    </div>
                    <div>
                      <Label htmlFor="role">Fonction *</Label>
                      <Input id="role" name="role" required placeholder="Propriétaire, CEO, etc." />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="company">Entreprise (optionnel)</Label>
                      <Input id="company" name="company" placeholder="Ma Société" />
                    </div>
                    <div>
                      <Label htmlFor="service">Service utilisé *</Label>
                      <Select name="service" required>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="conciergerie">Conciergerie</SelectItem>
                          <SelectItem value="it">IT Solutions</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="rating">Note *</Label>
                    <Select name="rating" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez une note" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5">5 étoiles - Excellent</SelectItem>
                        <SelectItem value="4">4 étoiles - Très bien</SelectItem>
                        <SelectItem value="3">3 étoiles - Bien</SelectItem>
                        <SelectItem value="2">2 étoiles - Moyen</SelectItem>
                        <SelectItem value="1">1 étoile - Insatisfait</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="comment">Votre témoignage *</Label>
                    <Textarea 
                      id="comment" 
                      name="comment" 
                      required 
                      rows={5}
                      placeholder="Partagez votre expérience avec nos services..."
                    />
                  </div>

                  <div className="flex gap-2 justify-end">
                    <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
                      Annuler
                    </Button>
                    <Button type="submit">
                      Publier mon témoignage
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Testimonials Tabs */}
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
              <TabsTrigger value="all">Tous ({testimonials.length})</TabsTrigger>
              <TabsTrigger value="conciergerie">Conciergerie ({conciergerieTestimonials.length})</TabsTrigger>
              <TabsTrigger value="it">IT ({itTestimonials.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-8">
              <div className="grid md:grid-cols-2 gap-6">
                {testimonials.map((testimonial) => (
                  <Card key={testimonial.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg">
                            {testimonial.name.charAt(0)}
                          </div>
                          <div>
                            <CardTitle className="text-base">{testimonial.name}</CardTitle>
                            <CardDescription className="text-sm">
                              {testimonial.role}
                              {testimonial.company && ` - ${testimonial.company}`}
                            </CardDescription>
                          </div>
                        </div>
                        <Badge variant={testimonial.service === 'conciergerie' ? 'default' : 'secondary'}>
                          {testimonial.service === 'conciergerie' ? 'Conciergerie' : 'IT'}
                        </Badge>
                      </div>
                      {renderStars(testimonial.rating)}
                    </CardHeader>
                    <CardContent>
                      <div className="relative">
                        <Quote className="absolute -top-2 -left-2 h-8 w-8 text-blue-200" />
                        <p className="text-sm text-muted-foreground italic pl-6">
                          {testimonial.comment}
                        </p>
                      </div>
                      <div className="flex justify-between items-center mt-4 text-xs text-muted-foreground">
                        <span>{new Date(testimonial.date).toLocaleDateString('fr-FR', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}</span>
                        {testimonial.verified && (
                          <Badge variant="outline" className="text-xs">
                            Vérifié
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="conciergerie" className="mt-8">
              <div className="grid md:grid-cols-2 gap-6">
                {conciergerieTestimonials.map((testimonial) => (
                  <Card key={testimonial.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg">
                            {testimonial.name.charAt(0)}
                          </div>
                          <div>
                            <CardTitle className="text-base">{testimonial.name}</CardTitle>
                            <CardDescription className="text-sm">
                              {testimonial.role}
                              {testimonial.company && ` - ${testimonial.company}`}
                            </CardDescription>
                          </div>
                        </div>
                      </div>
                      {renderStars(testimonial.rating)}
                    </CardHeader>
                    <CardContent>
                      <div className="relative">
                        <Quote className="absolute -top-2 -left-2 h-8 w-8 text-blue-200" />
                        <p className="text-sm text-muted-foreground italic pl-6">
                          {testimonial.comment}
                        </p>
                      </div>
                      <div className="flex justify-between items-center mt-4 text-xs text-muted-foreground">
                        <span>{new Date(testimonial.date).toLocaleDateString('fr-FR', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}</span>
                        {testimonial.verified && (
                          <Badge variant="outline" className="text-xs">
                            Vérifié
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="it" className="mt-8">
              <div className="grid md:grid-cols-2 gap-6">
                {itTestimonials.map((testimonial) => (
                  <Card key={testimonial.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                            {testimonial.name.charAt(0)}
                          </div>
                          <div>
                            <CardTitle className="text-base">{testimonial.name}</CardTitle>
                            <CardDescription className="text-sm">
                              {testimonial.role}
                              {testimonial.company && ` - ${testimonial.company}`}
                            </CardDescription>
                          </div>
                        </div>
                      </div>
                      {renderStars(testimonial.rating)}
                    </CardHeader>
                    <CardContent>
                      <div className="relative">
                        <Quote className="absolute -top-2 -left-2 h-8 w-8 text-indigo-200" />
                        <p className="text-sm text-muted-foreground italic pl-6">
                          {testimonial.comment}
                        </p>
                      </div>
                      <div className="flex justify-between items-center mt-4 text-xs text-muted-foreground">
                        <span>{new Date(testimonial.date).toLocaleDateString('fr-FR', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}</span>
                        {testimonial.verified && (
                          <Badge variant="outline" className="text-xs">
                            Vérifié
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
