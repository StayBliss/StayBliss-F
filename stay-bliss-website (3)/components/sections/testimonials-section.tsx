'use client'

import React from "react"

import { useState, useEffect } from 'react'
import { Star, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface Testimonial {
  id: string
  name: string
  company: string
  service: 'conciergerie' | 'it'
  rating: number
  comment: string
  date: string
}

export function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [filter, setFilter] = useState<'all' | 'conciergerie' | 'it'>('all')
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    service: 'conciergerie' as 'conciergerie' | 'it',
    rating: 5,
    comment: '',
  })

  useEffect(() => {
    const stored = localStorage.getItem('staybliss_testimonials')
    if (stored) {
      setTestimonials(JSON.parse(stored))
    }
  }, [])

  const saveTestimonials = (newTestimonials: Testimonial[]) => {
    localStorage.setItem('staybliss_testimonials', JSON.stringify(newTestimonials))
    setTestimonials(newTestimonials)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newTestimonial: Testimonial = {
      id: Date.now().toString(),
      ...formData,
      date: new Date().toLocaleDateString('fr-FR'),
    }
    saveTestimonials([...testimonials, newTestimonial])
    setFormData({ name: '', company: '', service: 'conciergerie', rating: 5, comment: '' })
    setIsDialogOpen(false)
  }

  const handleDelete = (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce témoignage ?')) {
      saveTestimonials(testimonials.filter((t) => t.id !== id))
    }
  }

  const filteredTestimonials = testimonials.filter(
    (t) => filter === 'all' || t.service === filter
  )

  return (
    <section id="temoignages" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-6 text-balance">
            Ils nous font <span className="text-accent">confiance</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Découvrez les témoignages de nos clients satisfaits
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
          <div className="flex gap-2">
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              onClick={() => setFilter('all')}
              size="sm"
            >
              Tous
            </Button>
            <Button
              variant={filter === 'conciergerie' ? 'default' : 'outline'}
              onClick={() => setFilter('conciergerie')}
              size="sm"
            >
              Conciergerie
            </Button>
            <Button
              variant={filter === 'it' ? 'default' : 'outline'}
              onClick={() => setFilter('it')}
              size="sm"
            >
              IT Solutions
            </Button>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-accent hover:bg-accent/90">
                <Plus className="mr-2" size={18} />
                Ajouter un témoignage
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Nouveau témoignage</DialogTitle>
                <DialogDescription>Partagez votre expérience avec Stay Bliss</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Nom *</Label>
                    <Input
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <Label htmlFor="company">Entreprise</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Nom de l'entreprise"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="service">Service utilisé *</Label>
                    <Select
                      value={formData.service}
                      onValueChange={(value: 'conciergerie' | 'it') =>
                        setFormData({ ...formData, service: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="conciergerie">Conciergerie</SelectItem>
                        <SelectItem value="it">IT Solutions</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="rating">Note *</Label>
                    <Select
                      value={formData.rating.toString()}
                      onValueChange={(value) => setFormData({ ...formData, rating: parseInt(value) })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5">5 étoiles</SelectItem>
                        <SelectItem value="4">4 étoiles</SelectItem>
                        <SelectItem value="3">3 étoiles</SelectItem>
                        <SelectItem value="2">2 étoiles</SelectItem>
                        <SelectItem value="1">1 étoile</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="comment">Commentaire *</Label>
                  <Textarea
                    id="comment"
                    required
                    value={formData.comment}
                    onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                    placeholder="Partagez votre expérience..."
                    rows={4}
                  />
                </div>

                <div className="flex gap-2">
                  <Button type="submit" className="flex-1 bg-accent hover:bg-accent/90">
                    Publier
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsDialogOpen(false)}
                  >
                    Annuler
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {filteredTestimonials.length === 0 ? (
          <div className="text-center py-16 bg-card rounded-lg border border-border">
            <p className="text-muted-foreground mb-4">Aucun témoignage pour le moment</p>
            <Button onClick={() => setIsDialogOpen(true)} variant="outline">
              <Plus className="mr-2" size={18} />
              Ajouter le premier témoignage
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTestimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-card p-6 rounded-lg border border-border hover:shadow-lg transition-shadow relative"
              >
                <Button
                  size="sm"
                  variant="ghost"
                  className="absolute top-2 right-2"
                  onClick={() => handleDelete(testimonial.id)}
                >
                  <Trash2 size={14} />
                </Button>

                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < testimonial.rating ? 'fill-accent text-accent' : 'text-muted'}
                    />
                  ))}
                </div>

                <p className="text-sm leading-relaxed mb-4 text-muted-foreground italic">
                  "{testimonial.comment}"
                </p>

                <div className="border-t border-border pt-4">
                  <p className="font-semibold">{testimonial.name}</p>
                  {testimonial.company && (
                    <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                  )}
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded">
                      {testimonial.service === 'conciergerie' ? 'Conciergerie' : 'IT Solutions'}
                    </span>
                    <span className="text-xs text-muted-foreground">{testimonial.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
