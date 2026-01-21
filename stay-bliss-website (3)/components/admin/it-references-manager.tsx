'use client'

import React from "react"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { ImageUpload } from '@/components/admin/image-upload'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Plus, Edit, Trash2, Save, X, Building } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

interface ITReference {
  id: string
  companyName: string
  industry: string
  description: string
  logo: string
  website: string
  year: string
}

export function ITReferencesManager() {
  const { toast } = useToast()
  const [references, setReferences] = useState<ITReference[]>([])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingReference, setEditingReference] = useState<ITReference | null>(null)
  const [formData, setFormData] = useState<Omit<ITReference, 'id'>>({
    companyName: '',
    industry: '',
    description: '',
    logo: '',
    website: '',
    year: new Date().getFullYear().toString(),
  })

  useEffect(() => {
    loadReferences()
  }, [])

  const loadReferences = () => {
    const stored = localStorage.getItem('staybliss_it_references')
    if (stored) {
      setReferences(JSON.parse(stored))
    }
  }

  const saveReferences = (updatedReferences: ITReference[]) => {
    localStorage.setItem('staybliss_it_references', JSON.stringify(updatedReferences))
    setReferences(updatedReferences)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingReference) {
      const updatedReferences = references.map((r) =>
        r.id === editingReference.id ? { ...formData, id: editingReference.id } : r
      )
      saveReferences(updatedReferences)
      toast({
        title: 'Référence mise à jour',
        description: 'La référence a été modifiée avec succès.',
      })
    } else {
      const newReference: ITReference = {
        ...formData,
        id: Date.now().toString(),
      }
      saveReferences([...references, newReference])
      toast({
        title: 'Référence ajoutée',
        description: 'La nouvelle référence a été créée avec succès.',
      })
    }

    resetForm()
    setIsDialogOpen(false)
  }

  const handleEdit = (reference: ITReference) => {
    setEditingReference(reference)
    setFormData({
      companyName: reference.companyName,
      industry: reference.industry,
      description: reference.description,
      logo: reference.logo,
      website: reference.website,
      year: reference.year,
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette référence ?')) {
      const updatedReferences = references.filter((r) => r.id !== id)
      saveReferences(updatedReferences)
      toast({
        title: 'Référence supprimée',
        description: 'La référence a été supprimée avec succès.',
      })
    }
  }

  const resetForm = () => {
    setFormData({
      companyName: '',
      industry: '',
      description: '',
      logo: '',
      website: '',
      year: new Date().getFullYear().toString(),
    })
    setEditingReference(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Références & Clients</h2>
          <p className="text-muted-foreground">Gérez vos clients et partenaires Stay Bliss IT</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open)
          if (!open) resetForm()
        }}>
          <DialogTrigger asChild>
            <Button className="gap-2 bg-gradient-secondary">
              <Plus size={18} />
              Ajouter une référence
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingReference ? 'Modifier la référence' : 'Nouvelle référence client'}
              </DialogTitle>
              <DialogDescription>
                Ajoutez un client ou partenaire de Stay Bliss IT
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="companyName">Nom de l'entreprise *</Label>
                  <Input
                    id="companyName"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="Entreprise ABC"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="industry">Secteur d'activité *</Label>
                  <Input
                    id="industry"
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    placeholder="E-commerce, Finance, Santé..."
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Description de la collaboration..."
                  rows={3}
                  required
                />
              </div>

              <div>
                <ImageUpload
                  id="logo"
                  label="Logo de l'entreprise"
                  value={formData.logo}
                  onChange={(value) => setFormData({ ...formData, logo: value })}
                  placeholder="https://example.com/logo.png"
                />
              </div>

              <div>
                <Label htmlFor="website">Site web</Label>
                <Input
                  id="website"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  placeholder="https://www.example.com"
                />
              </div>

              <div>
                <Label htmlFor="year">Année de collaboration</Label>
                <Input
                  id="year"
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                  placeholder="2024"
                />
              </div>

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
                <Button type="submit" className="bg-gradient-secondary">
                  <Save size={16} className="mr-2" />
                  {editingReference ? 'Mettre à jour' : 'Créer'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* References List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {references.length === 0 ? (
          <Card className="col-span-full">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Building size={48} className="text-muted-foreground mb-4" />
              <p className="text-muted-foreground text-center">
                Aucune référence pour le moment. Ajoutez vos clients et partenaires.
              </p>
            </CardContent>
          </Card>
        ) : (
          references.map((reference) => (
            <Card key={reference.id} className="hover-scale">
              <CardHeader>
                {reference.logo && (
                  <div className="w-full h-24 flex items-center justify-center mb-4 bg-muted rounded-lg p-4">
                    <img
                      src={reference.logo || "/placeholder.svg"}
                      alt={reference.companyName}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                )}
                <CardTitle className="line-clamp-1">{reference.companyName}</CardTitle>
                <CardDescription className="line-clamp-1">{reference.industry}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-foreground/70 line-clamp-2 mb-4">
                  {reference.description}
                </p>
                <div className="text-xs text-muted-foreground mb-4">
                  {reference.website && (
                    <p className="line-clamp-1">{reference.website}</p>
                  )}
                  {reference.year && <p>Depuis {reference.year}</p>}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(reference)}
                    className="flex-1"
                  >
                    <Edit size={14} className="mr-1" />
                    Modifier
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(reference.id)}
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
