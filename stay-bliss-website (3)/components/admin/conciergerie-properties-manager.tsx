'use client'

import React from "react"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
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
import { Plus, Edit, Trash2, Save, X, MapPin, Home } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { ImageUpload } from '@/components/admin/image-upload'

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

export function ConciergeriePropertiesManager() {
  const { toast } = useToast()
  const [properties, setProperties] = useState<Property[]>([])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingProperty, setEditingProperty] = useState<Property | null>(null)
  const [formData, setFormData] = useState<Omit<Property, 'id'>>({
    name: '',
    address: '',
    city: '',
    type: 'appartement',
    rooms: '',
    surface: '',
    price: '',
    description: '',
    pack: 'starter',
    image: '',
  })

  useEffect(() => {
    loadProperties()
  }, [])

  const loadProperties = () => {
    const stored = localStorage.getItem('conciergerie_properties')
    if (stored) {
      setProperties(JSON.parse(stored))
    }
  }

  const saveProperties = (updatedProperties: Property[]) => {
    localStorage.setItem('conciergerie_properties', JSON.stringify(updatedProperties))
    setProperties(updatedProperties)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingProperty) {
      const updatedProperties = properties.map((p) =>
        p.id === editingProperty.id ? { ...formData, id: editingProperty.id } : p
      )
      saveProperties(updatedProperties)
      toast({
        title: 'Bien mis à jour',
        description: 'Le bien a été modifié avec succès.',
      })
    } else {
      const newProperty: Property = {
        ...formData,
        id: Date.now().toString(),
      }
      saveProperties([...properties, newProperty])
      toast({
        title: 'Bien ajouté',
        description: 'Le nouveau bien a été créé avec succès.',
      })
    }

    resetForm()
    setIsDialogOpen(false)
  }

  const handleEdit = (property: Property) => {
    setEditingProperty(property)
    setFormData({
      name: property.name,
      address: property.address,
      city: property.city,
      type: property.type,
      rooms: property.rooms,
      surface: property.surface,
      price: property.price,
      description: property.description,
      pack: property.pack,
      image: property.image,
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce bien ?')) {
      const updatedProperties = properties.filter((p) => p.id !== id)
      saveProperties(updatedProperties)
      toast({
        title: 'Bien supprimé',
        description: 'Le bien a été supprimé avec succès.',
      })
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      address: '',
      city: '',
      type: 'appartement',
      rooms: '',
      surface: '',
      price: '',
      description: '',
      pack: 'starter',
      image: '',
    })
    setEditingProperty(null)
  }

  const getPackLabel = (pack: string) => {
    switch (pack) {
      case 'starter': return 'Starter (15%)'
      case 'premium': return 'Premium (20%)'
      case 'prestige': return 'Prestige (25%)'
      default: return pack
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Biens en Gestion</h2>
          <p className="text-muted-foreground">Gérez vos propriétés en conciergerie</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open)
          if (!open) resetForm()
        }}>
          <DialogTrigger asChild>
            <Button className="gap-2 bg-gradient-primary">
              <Plus size={18} />
              Ajouter un bien
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingProperty ? 'Modifier le bien' : 'Nouveau bien en gestion'}
              </DialogTitle>
              <DialogDescription>
                Remplissez les informations du bien immobilier
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Nom du bien *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Appartement lumineux centre-ville"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="address">Adresse *</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="12 rue de la République"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="city">Ville *</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="Paris"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="type">Type de bien *</Label>
                  <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="appartement">Appartement</SelectItem>
                      <SelectItem value="maison">Maison</SelectItem>
                      <SelectItem value="studio">Studio</SelectItem>
                      <SelectItem value="villa">Villa</SelectItem>
                      <SelectItem value="loft">Loft</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="pack">Pack conciergerie *</Label>
                  <Select value={formData.pack} onValueChange={(value) => setFormData({ ...formData, pack: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="starter">Starter (15%)</SelectItem>
                      <SelectItem value="premium">Premium (20%)</SelectItem>
                      <SelectItem value="prestige">Prestige (25%)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="rooms">Pièces</Label>
                  <Input
                    id="rooms"
                    value={formData.rooms}
                    onChange={(e) => setFormData({ ...formData, rooms: e.target.value })}
                    placeholder="3"
                  />
                </div>
                <div>
                  <Label htmlFor="surface">Surface (m²)</Label>
                  <Input
                    id="surface"
                    value={formData.surface}
                    onChange={(e) => setFormData({ ...formData, surface: e.target.value })}
                    placeholder="75"
                  />
                </div>
                <div>
                  <Label htmlFor="price">Prix / nuit</Label>
                  <Input
                    id="price"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="150"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Description du bien..."
                  rows={4}
                />
              </div>

              <ImageUpload
                id="image"
                label="Photo du bien"
                value={formData.image}
                onChange={(value) => setFormData({ ...formData, image: value })}
                placeholder="https://example.com/image.jpg"
              />

              <div className="flex gap-2 justify-end pt-4 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsDialogOpen(false)
                    resetForm()
                  }}
                >
                  <X size={16} className="mr-2" />
                  Annuler
                </Button>
                <Button type="submit" className="bg-gradient-primary">
                  <Save size={16} className="mr-2" />
                  {editingProperty ? 'Mettre à jour' : 'Créer'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Properties List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.length === 0 ? (
          <Card className="col-span-full">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Home size={48} className="text-muted-foreground mb-4" />
              <p className="text-muted-foreground text-center">
                Aucun bien en gestion pour le moment. Cliquez sur "Ajouter un bien" pour commencer.
              </p>
            </CardContent>
          </Card>
        ) : (
          properties.map((property) => (
            <Card key={property.id} className="hover-scale">
              <CardHeader>
                <img
                  src={property.image || 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/7fa9fee1-b983-4c4e-90f9-7ee97e6d1098.png'}
                  alt={property.name}
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
                <CardTitle className="line-clamp-1">{property.name}</CardTitle>
                <CardDescription className="flex items-center gap-1">
                  <MapPin size={14} />
                  <span className="line-clamp-1">{property.city}</span>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Type:</span>
                    <span className="font-medium capitalize">{property.type}</span>
                  </div>
                  {property.rooms && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Pièces:</span>
                      <span className="font-medium">{property.rooms}</span>
                    </div>
                  )}
                  {property.surface && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Surface:</span>
                      <span className="font-medium">{property.surface} m²</span>
                    </div>
                  )}
                  {property.price && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Prix / nuit:</span>
                      <span className="font-medium">{property.price}€</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Pack:</span>
                    <span className="font-semibold text-accent">{getPackLabel(property.pack)}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(property)}
                    className="flex-1"
                  >
                    <Edit size={14} className="mr-1" />
                    Modifier
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(property.id)}
                    className="flex-1"
                  >
                    <Trash2 size={14} className="mr-1" />
                    Supprimer
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
