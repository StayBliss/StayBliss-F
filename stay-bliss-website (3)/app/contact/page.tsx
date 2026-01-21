'use client'

import React from "react"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/hooks/use-toast'
import { Mail, Phone, MapPin, Send, Clock, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react'

export default function ContactPage() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: 'Message envoyé !',
        description: 'Nous vous répondrons dans les plus brefs délais.',
      })
      setIsSubmitting(false)
      e.currentTarget.reset()
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge className="mb-4">Contactez-nous</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Parlons de votre projet</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Notre équipe est à votre écoute pour répondre à toutes vos questions
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Informations de contact</CardTitle>
                  <CardDescription>
                    Plusieurs moyens pour nous joindre
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium mb-1">Email</div>
                      <a href="mailto:contact@staybliss.com" className="text-sm text-muted-foreground hover:text-blue-600">
                        contact@staybliss.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <div className="font-medium mb-1">Téléphone</div>
                      <a href="tel:+33123456789" className="text-sm text-muted-foreground hover:text-blue-600">
                        +33 1 23 45 67 89
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <div className="font-medium mb-1">Adresse</div>
                      <p className="text-sm text-muted-foreground">
                        Paris, France
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-lg bg-orange-100 flex items-center justify-center flex-shrink-0">
                      <Clock className="h-5 w-5 text-orange-600" />
                    </div>
                    <div>
                      <div className="font-medium mb-1">Horaires</div>
                      <p className="text-sm text-muted-foreground">
                        Lun - Ven: 9h - 18h<br />
                        Sam: 10h - 16h
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Suivez-nous</CardTitle>
                  <CardDescription>
                    Restez connectés sur les réseaux sociaux
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-3">
                    <Button variant="outline" size="icon" asChild>
                      <a href="#" aria-label="Facebook">
                        <Facebook className="h-5 w-5" />
                      </a>
                    </Button>
                    <Button variant="outline" size="icon" asChild>
                      <a href="#" aria-label="Twitter">
                        <Twitter className="h-5 w-5" />
                      </a>
                    </Button>
                    <Button variant="outline" size="icon" asChild>
                      <a href="#" aria-label="LinkedIn">
                        <Linkedin className="h-5 w-5" />
                      </a>
                    </Button>
                    <Button variant="outline" size="icon" asChild>
                      <a href="#" aria-label="Instagram">
                        <Instagram className="h-5 w-5" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
                <CardHeader>
                  <CardTitle className="text-white">Besoin urgent ?</CardTitle>
                  <CardDescription className="text-blue-100">
                    Service conciergerie disponible 24/7
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="secondary" className="w-full" asChild>
                    <a href="tel:+33123456789">
                      <Phone className="h-4 w-4 mr-2" />
                      Appeler maintenant
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Envoyez-nous un message</CardTitle>
                  <CardDescription>
                    Remplissez le formulaire ci-dessous et nous vous répondrons rapidement
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Nom complet *</Label>
                        <Input 
                          id="name" 
                          name="name" 
                          required 
                          placeholder="Jean Dupont"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input 
                          id="email" 
                          name="email" 
                          type="email" 
                          required 
                          placeholder="jean@exemple.fr"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="phone">Téléphone</Label>
                        <Input 
                          id="phone" 
                          name="phone" 
                          type="tel"
                          placeholder="+33 6 12 34 56 78"
                        />
                      </div>
                      <div>
                        <Label htmlFor="service">Service concerné *</Label>
                        <Select name="service" required>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionnez un service" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="conciergerie">Conciergerie</SelectItem>
                            <SelectItem value="it">IT Solutions</SelectItem>
                            <SelectItem value="both">Les deux</SelectItem>
                            <SelectItem value="other">Autre</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="subject">Sujet *</Label>
                      <Input 
                        id="subject" 
                        name="subject" 
                        required 
                        placeholder="De quoi souhaitez-vous discuter ?"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message">Votre message *</Label>
                      <Textarea 
                        id="message" 
                        name="message" 
                        required 
                        rows={6}
                        placeholder="Décrivez votre projet, vos besoins ou vos questions..."
                      />
                    </div>

                    <div className="bg-slate-50 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground">
                        En soumettant ce formulaire, vous acceptez que vos données soient utilisées pour vous recontacter concernant votre demande. 
                        Vos informations ne seront jamais partagées avec des tiers.
                      </p>
                    </div>

                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="h-4 w-4 mr-2 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                          Envoi en cours...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          Envoyer le message
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* FAQ rapide */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Questions fréquentes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Quel est le délai de réponse ?</h4>
                    <p className="text-sm text-muted-foreground">
                      Nous répondons généralement sous 24h ouvrées. Pour les urgences, appelez-nous directement.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Proposez-vous des devis gratuits ?</h4>
                    <p className="text-sm text-muted-foreground">
                      Oui, tous nos devis sont gratuits et sans engagement. Utilisez notre générateur de devis en ligne pour une estimation rapide.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Puis-je planifier un rendez-vous ?</h4>
                    <p className="text-sm text-muted-foreground">
                      Absolument ! Mentionnez votre disponibilité dans le message et nous vous proposerons des créneaux.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
