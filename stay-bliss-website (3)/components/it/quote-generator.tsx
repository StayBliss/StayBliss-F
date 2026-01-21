'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Download, Calculator, Building2, Laptop } from 'lucide-react'

export function QuoteGenerator() {
  const [pole, setPole] = useState<'conciergerie' | 'it'>('it')
  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: '',
    projectType: '',
    description: '',
    timeline: '',
  })

  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const [quote, setQuote] = useState<number | null>(null)

  const conciergerieServices = [
    { id: 'pack20', name: 'Pack 20% - Commission sur revenus', price: 0 },
    { id: 'pack25', name: 'Pack 25% - Commission sur revenus', price: 0 },
    { id: 'pack30', name: 'Pack 30% - Commission sur revenus', price: 0 },
    { id: 'cleaning', name: 'Ménage professionnel par séjour', price: 800 },
    { id: 'linen', name: 'Linge de maison premium', price: 400 },
    { id: 'maintenance', name: 'Maintenance et réparations', price: 1500 },
    { id: 'photos', name: 'Photos professionnelles', price: 2500 },
  ]

  const itServices = [
    { id: 'erp-sap', name: 'ERP SAP', price: 150000 },
    { id: 'erp-odoo', name: 'ERP Odoo', price: 80000 },
    { id: 'infrastructure', name: 'Infrastructure réseau', price: 50000 },
    { id: 'firewall', name: 'Firewall & Sécurité', price: 30000 },
    { id: 'webapp', name: 'Application web', price: 40000 },
    { id: 'mobile', name: 'Application mobile', price: 50000 },
    { id: 'ged', name: 'GED & SharePoint', price: 60000 },
    { id: 'uxui', name: 'UX/UI Design', price: 25000 },
    { id: 'saas', name: 'Solution SaaS', price: 120000 },
  ]

  const services = pole === 'conciergerie' ? conciergerieServices : itServices

  const handleServiceToggle = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId]
    )
  }

  const handlePoleChange = (newPole: 'conciergerie' | 'it') => {
    setPole(newPole)
    setSelectedServices([])
    setQuote(null)
  }

  const calculateQuote = () => {
    const total = selectedServices.reduce((sum, serviceId) => {
      const service = services.find((s) => s.id === serviceId)
      return sum + (service?.price || 0)
    }, 0)
    setQuote(total)
  }

  const generatePDF = () => {
    const poleName = pole === 'conciergerie' ? 'CONCIERGERIE' : 'SOLUTIONS IT'
    const quoteContent = `
DEVIS STAY BLISS - ${poleName}

Client: ${formData.clientName}
Email: ${formData.clientEmail}
Type de projet: ${formData.projectType}
Délai: ${formData.timeline}

Description:
${formData.description}

Services sélectionnés:
${selectedServices
  .map((id) => {
    const service = services.find((s) => s.id === id)
    return `- ${service?.name}: ${service?.price} DHS`
  })
  .join('\n')}

TOTAL: ${quote?.toLocaleString()} DHS HT
TVA (20%): ${quote ? (quote * 0.2).toLocaleString() : 0} DHS
TOTAL TTC: ${quote ? (quote * 1.2).toLocaleString() : 0} DHS

Ce devis est valable 30 jours.
    `
    const blob = new Blob([quoteContent], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `devis-staybliss-${pole}-${Date.now()}.txt`
    a.click()
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Tabs value={pole} onValueChange={(value) => handlePoleChange(value as 'conciergerie' | 'it')} className="mb-8">
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
          <TabsTrigger value="conciergerie" className="flex items-center gap-2">
            <Building2 size={16} />
            Conciergerie
          </TabsTrigger>
          <TabsTrigger value="it" className="flex items-center gap-2">
            <Laptop size={16} />
            IT Solutions
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="bg-card p-8 rounded-lg border border-border">
        <h3 className="text-2xl font-bold mb-2">Générateur de Devis Rapide</h3>
        <p className="text-sm text-muted-foreground mb-6">
          {pole === 'conciergerie' 
            ? 'Créez votre devis pour nos services de conciergerie'
            : 'Estimez le coût de votre projet IT'}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <Label htmlFor="clientName">Nom du client *</Label>
            <Input
              id="clientName"
              value={formData.clientName}
              onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
              placeholder="Entreprise ou particulier"
            />
          </div>
          <div>
            <Label htmlFor="clientEmail">Email *</Label>
            <Input
              id="clientEmail"
              type="email"
              value={formData.clientEmail}
              onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
              placeholder="contact@exemple.com"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <Label htmlFor="projectType">Type de projet</Label>
            <Select value={formData.projectType} onValueChange={(value) => setFormData({ ...formData, projectType: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionnez un type" />
              </SelectTrigger>
              <SelectContent>
                {pole === 'conciergerie' ? (
                  <>
                    <SelectItem value="gestion">Gestion complète</SelectItem>
                    <SelectItem value="location">Location saisonnière</SelectItem>
                    <SelectItem value="entretien">Entretien uniquement</SelectItem>
                  </>
                ) : (
                  <>
                    <SelectItem value="erp">ERP (SAP/Odoo)</SelectItem>
                    <SelectItem value="infrastructure">Infrastructure IT</SelectItem>
                    <SelectItem value="security">Sécurité informatique</SelectItem>
                    <SelectItem value="digitalisation">Digitalisation</SelectItem>
                    <SelectItem value="ged">GED & SharePoint</SelectItem>
                    <SelectItem value="design">UX/UI Design</SelectItem>
                  </>
                )}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="timeline">Délai souhaité</Label>
            <Select value={formData.timeline} onValueChange={(value) => setFormData({ ...formData, timeline: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionnez un délai" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1-2weeks">1-2 semaines</SelectItem>
                <SelectItem value="1month">1 mois</SelectItem>
                <SelectItem value="2-3months">2-3 mois</SelectItem>
                <SelectItem value="3+months">3+ mois</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mb-6">
          <Label htmlFor="description">Description du projet</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Décrivez votre projet et vos besoins..."
            rows={4}
          />
        </div>

        <div className="mb-6">
          <Label className="mb-3 block">Services souhaités</Label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {services.map((service) => (
              <div key={service.id} className="flex items-center space-x-2 p-3 bg-muted/50 rounded-lg">
                <Checkbox
                  id={service.id}
                  checked={selectedServices.includes(service.id)}
                  onCheckedChange={() => handleServiceToggle(service.id)}
                />
                <label
                  htmlFor={service.id}
                  className="flex-1 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  {service.name}
                </label>
                {pole === 'conciergerie' && (
                  <span className="text-sm font-semibold text-accent">{service.price} DHS</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <Button
          onClick={calculateQuote}
          className="w-full mb-4 bg-accent hover:bg-accent/90"
          disabled={selectedServices.length === 0}
        >
          <Calculator className="mr-2" size={18} />
          Calculer le devis
        </Button>

        {quote !== null && (
          <div className="bg-accent/10 border-2 border-accent rounded-lg p-6 mb-4">
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Estimation totale</p>
              <p className="text-4xl font-bold text-accent mb-1">{quote.toLocaleString()} DHS HT</p>
              <p className="text-sm text-muted-foreground">
                {(quote * 1.2).toLocaleString()} DHS TTC (TVA 20%)
              </p>
            </div>
          </div>
        )}

        {quote !== null && (
          <Button onClick={generatePDF} variant="outline" className="w-full bg-transparent">
            <Download className="mr-2" size={18} />
            Télécharger le devis
          </Button>
        )}
      </div>

      <div className="mt-6 text-center text-sm text-muted-foreground">
        <p>Ce devis est une estimation indicative. Un devis détaillé vous sera envoyé après étude de votre projet.</p>
      </div>
    </div>
  )
}
