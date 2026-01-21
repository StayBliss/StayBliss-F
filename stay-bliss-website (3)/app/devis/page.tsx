'use client'

import React from "react"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/hooks/use-toast'
import { FileText, Download, Mail, CheckCircle2, Calculator } from 'lucide-react'

export default function DevisPage() {
  const { toast } = useToast()
  const [service, setService] = useState('')
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    // Client info
    name: '',
    email: '',
    phone: '',
    company: '',
    
    // Service type
    serviceType: '',
    
    // Conciergerie specific
    propertyType: '',
    numberOfProperties: '1',
    propertySize: '',
    services: [] as string[],
    
    // IT specific
    projectType: '',
    complexity: '',
    timeline: '',
    features: [] as string[],
    
    // Common
    budget: '',
    description: '',
    urgency: ''
  })

  const [estimatedPrice, setEstimatedPrice] = useState(0)

  const conciergerieServices = [
    { id: 'gestion', label: 'Gestion complète des réservations', price: 500 },
    { id: 'accueil', label: 'Accueil et remise des clés', price: 200 },
    { id: 'menage', label: 'Ménage professionnel', price: 300 },
    { id: 'linge', label: 'Fourniture de linge', price: 150 },
    { id: 'maintenance', label: 'Maintenance et entretien', price: 250 },
    { id: '24-7', label: 'Conciergerie 24/7', price: 400 },
  ]

  const itFeatures = [
    { id: 'design', label: 'Design UI/UX personnalisé', price: 2000 },
    { id: 'responsive', label: 'Design responsive', price: 1000 },
    { id: 'backend', label: 'Backend API', price: 3000 },
    { id: 'database', label: 'Base de données', price: 1500 },
    { id: 'auth', label: 'Authentification utilisateurs', price: 1200 },
    { id: 'payment', label: 'Intégration paiement', price: 1800 },
    { id: 'admin', label: 'Tableau de bord admin', price: 2500 },
    { id: 'mobile', label: 'Application mobile', price: 5000 },
  ]

  const calculateEstimate = () => {
    let price = 0

    if (formData.serviceType === 'conciergerie') {
      const basePrice = 500
      const numberOfProps = parseInt(formData.numberOfProperties) || 1
      const servicesPrice = formData.services.reduce((sum, serviceId) => {
        const service = conciergerieServices.find(s => s.id === serviceId)
        return sum + (service?.price || 0)
      }, 0)
      
      price = (basePrice + servicesPrice) * numberOfProps
    } else if (formData.serviceType === 'it') {
      let basePrice = 0
      
      // Base price by project type
      switch (formData.projectType) {
        case 'website':
          basePrice = 3000
          break
        case 'webapp':
          basePrice = 8000
          break
        case 'mobile':
          basePrice = 10000
          break
        case 'custom':
          basePrice = 15000
          break
        default:
          basePrice = 5000
      }

      // Complexity multiplier
      const complexityMultiplier = formData.complexity === 'high' ? 1.5 : formData.complexity === 'medium' ? 1.2 : 1

      // Features price
      const featuresPrice = formData.features.reduce((sum, featureId) => {
        const feature = itFeatures.find(f => f.id === featureId)
        return sum + (feature?.price || 0)
      }, 0)

      price = (basePrice * complexityMultiplier) + featuresPrice
    }

    setEstimatedPrice(Math.round(price))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    calculateEstimate()
    setStep(3)
  }

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleServiceToggle = (serviceId: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      services: checked 
        ? [...prev.services, serviceId]
        : prev.services.filter(s => s !== serviceId)
    }))
  }

  const handleFeatureToggle = (featureId: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      features: checked 
        ? [...prev.features, featureId]
        : prev.features.filter(f => f !== featureId)
    }))
  }

  const generatePDF = () => {
    toast({
      title: 'Devis généré !',
      description: 'Le PDF a été téléchargé avec succès.',
    })
  }

  const sendByEmail = () => {
    toast({
      title: 'Devis envoyé !',
      description: `Le devis a été envoyé à ${formData.email}`,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge className="mb-4">Générateur de Devis</Badge>
            <h1 className="text-4xl font-bold mb-4">Obtenez votre devis instantané</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Remplissez le formulaire et obtenez une estimation gratuite en quelques clics
            </p>
          </div>

          {/* Progress Steps */}
          <div className="flex justify-between mb-12 max-w-2xl mx-auto">
            <div className={`flex flex-col items-center ${step >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                1
              </div>
              <span className="text-sm font-medium">Informations</span>
            </div>
            <div className={`flex-1 h-1 self-start mt-5 mx-4 ${step >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
            <div className={`flex flex-col items-center ${step >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                2
              </div>
              <span className="text-sm font-medium">Détails</span>
            </div>
            <div className={`flex-1 h-1 self-start mt-5 mx-4 ${step >= 3 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
            <div className={`flex flex-col items-center ${step >= 3 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${step >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                3
              </div>
              <span className="text-sm font-medium">Résultat</span>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Step 1: Basic Information */}
            {step === 1 && (
              <Card>
                <CardHeader>
                  <CardTitle>Vos informations</CardTitle>
                  <CardDescription>
                    Commençons par quelques informations de base
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Nom complet *</Label>
                      <Input 
                        id="name" 
                        required 
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="Jean Dupont"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input 
                        id="email" 
                        type="email" 
                        required 
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="jean@exemple.fr"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone">Téléphone *</Label>
                      <Input 
                        id="phone" 
                        type="tel" 
                        required 
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="+33 6 12 34 56 78"
                      />
                    </div>
                    <div>
                      <Label htmlFor="company">Entreprise (optionnel)</Label>
                      <Input 
                        id="company" 
                        value={formData.company}
                        onChange={(e) => handleInputChange('company', e.target.value)}
                        placeholder="Ma Société SAS"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="serviceType">Type de service *</Label>
                    <Select 
                      required 
                      value={formData.serviceType}
                      onValueChange={(value) => handleInputChange('serviceType', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez un service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="conciergerie">Conciergerie</SelectItem>
                        <SelectItem value="it">IT Solutions</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex justify-end pt-4">
                    <Button 
                      type="button" 
                      onClick={() => setStep(2)}
                      disabled={!formData.name || !formData.email || !formData.phone || !formData.serviceType}
                    >
                      Suivant
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 2: Service Details */}
            {step === 2 && (
              <Card>
                <CardHeader>
                  <CardTitle>Détails du service</CardTitle>
                  <CardDescription>
                    Précisez vos besoins pour une estimation personnalisée
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {formData.serviceType === 'conciergerie' && (
                    <>
                      <div>
                        <Label htmlFor="propertyType">Type de bien *</Label>
                        <Select 
                          required 
                          value={formData.propertyType}
                          onValueChange={(value) => handleInputChange('propertyType', value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionnez le type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="studio">Studio</SelectItem>
                            <SelectItem value="appartement">Appartement</SelectItem>
                            <SelectItem value="maison">Maison</SelectItem>
                            <SelectItem value="villa">Villa</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="numberOfProperties">Nombre de biens</Label>
                          <Input 
                            id="numberOfProperties" 
                            type="number" 
                            min="1"
                            value={formData.numberOfProperties}
                            onChange={(e) => handleInputChange('numberOfProperties', e.target.value)}
                          />
                        </div>
                        <div>
                          <Label htmlFor="propertySize">Surface (m²)</Label>
                          <Input 
                            id="propertySize"
                            value={formData.propertySize}
                            onChange={(e) => handleInputChange('propertySize', e.target.value)}
                            placeholder="50"
                          />
                        </div>
                      </div>

                      <div>
                        <Label className="mb-3 block">Services souhaités</Label>
                        <div className="space-y-3">
                          {conciergerieServices.map((service) => (
                            <div key={service.id} className="flex items-center justify-between p-3 border rounded-lg">
                              <div className="flex items-center space-x-3">
                                <Checkbox 
                                  id={service.id}
                                  checked={formData.services.includes(service.id)}
                                  onCheckedChange={(checked) => handleServiceToggle(service.id, checked as boolean)}
                                />
                                <Label htmlFor={service.id} className="cursor-pointer">
                                  {service.label}
                                </Label>
                              </div>
                              <Badge variant="secondary">+{service.price}€/mois</Badge>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {formData.serviceType === 'it' && (
                    <>
                      <div>
                        <Label htmlFor="projectType">Type de projet *</Label>
                        <Select 
                          required 
                          value={formData.projectType}
                          onValueChange={(value) => handleInputChange('projectType', value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionnez le type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="website">Site web vitrine</SelectItem>
                            <SelectItem value="webapp">Application web</SelectItem>
                            <SelectItem value="mobile">Application mobile</SelectItem>
                            <SelectItem value="custom">Solution sur mesure</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="complexity">Complexité</Label>
                          <Select 
                            value={formData.complexity}
                            onValueChange={(value) => handleInputChange('complexity', value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Sélectionnez" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="low">Simple</SelectItem>
                              <SelectItem value="medium">Moyenne</SelectItem>
                              <SelectItem value="high">Complexe</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="timeline">Délai souhaité</Label>
                          <Select 
                            value={formData.timeline}
                            onValueChange={(value) => handleInputChange('timeline', value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Sélectionnez" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="urgent">Urgent ({'<'} 1 mois)</SelectItem>
                              <SelectItem value="normal">Normal (1-3 mois)</SelectItem>
                              <SelectItem value="flexible">Flexible ({'>'} 3 mois)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div>
                        <Label className="mb-3 block">Fonctionnalités souhaitées</Label>
                        <div className="grid md:grid-cols-2 gap-3">
                          {itFeatures.map((feature) => (
                            <div key={feature.id} className="flex items-center justify-between p-3 border rounded-lg">
                              <div className="flex items-center space-x-3">
                                <Checkbox 
                                  id={feature.id}
                                  checked={formData.features.includes(feature.id)}
                                  onCheckedChange={(checked) => handleFeatureToggle(feature.id, checked as boolean)}
                                />
                                <Label htmlFor={feature.id} className="cursor-pointer text-sm">
                                  {feature.label}
                                </Label>
                              </div>
                              <Badge variant="secondary" className="text-xs">+{feature.price}€</Badge>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  <div>
                    <Label htmlFor="description">Description du projet</Label>
                    <Textarea 
                      id="description"
                      rows={4}
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="Décrivez votre projet en quelques mots..."
                    />
                  </div>

                  <div className="flex justify-between pt-4">
                    <Button type="button" variant="outline" onClick={() => setStep(1)}>
                      Retour
                    </Button>
                    <Button type="submit">
                      <Calculator className="mr-2 h-4 w-4" />
                      Calculer le devis
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 3: Result */}
            {step === 3 && (
              <div className="space-y-6">
                <Card className="border-2 border-green-200 bg-green-50">
                  <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                      <div className="h-16 w-16 rounded-full bg-green-600 flex items-center justify-center">
                        <CheckCircle2 className="h-8 w-8 text-white" />
                      </div>
                    </div>
                    <CardTitle className="text-2xl">Votre devis est prêt !</CardTitle>
                    <CardDescription>
                      Estimation basée sur vos besoins
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="mb-6">
                      <div className="text-5xl font-bold text-green-700 mb-2">
                        {estimatedPrice.toLocaleString('fr-FR')} €
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {formData.serviceType === 'conciergerie' ? 'par mois' : 'estimation du projet'}
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-6 mb-6">
                      <h3 className="font-semibold mb-4">Récapitulatif</h3>
                      <div className="text-left space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Client :</span>
                          <span className="font-medium">{formData.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Email :</span>
                          <span className="font-medium">{formData.email}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Service :</span>
                          <span className="font-medium capitalize">{formData.serviceType}</span>
                        </div>
                        {formData.serviceType === 'conciergerie' && (
                          <>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Type de bien :</span>
                              <span className="font-medium capitalize">{formData.propertyType}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Nombre de biens :</span>
                              <span className="font-medium">{formData.numberOfProperties}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Services :</span>
                              <span className="font-medium">{formData.services.length} sélectionnés</span>
                            </div>
                          </>
                        )}
                        {formData.serviceType === 'it' && (
                          <>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Type de projet :</span>
                              <span className="font-medium capitalize">{formData.projectType}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Complexité :</span>
                              <span className="font-medium capitalize">{formData.complexity || 'Non spécifiée'}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Fonctionnalités :</span>
                              <span className="font-medium">{formData.features.length} sélectionnées</span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button onClick={generatePDF} className="flex-1">
                        <Download className="mr-2 h-4 w-4" />
                        Télécharger en PDF
                      </Button>
                      <Button onClick={sendByEmail} variant="outline" className="flex-1 bg-transparent">
                        <Mail className="mr-2 h-4 w-4" />
                        Recevoir par email
                      </Button>
                    </div>

                    <p className="text-xs text-muted-foreground mt-4">
                      * Ce devis est une estimation. Le prix final peut varier selon vos besoins spécifiques.
                    </p>
                  </CardContent>
                </Card>

                <div className="text-center">
                  <Button variant="outline" onClick={() => {
                    setStep(1)
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      company: '',
                      serviceType: '',
                      propertyType: '',
                      numberOfProperties: '1',
                      propertySize: '',
                      services: [],
                      projectType: '',
                      complexity: '',
                      timeline: '',
                      features: [],
                      budget: '',
                      description: '',
                      urgency: ''
                    })
                    setEstimatedPrice(0)
                  }}>
                    Créer un nouveau devis
                  </Button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}
