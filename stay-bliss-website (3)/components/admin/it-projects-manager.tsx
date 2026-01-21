'use client'

import React from "react"
import { Laptop } from 'lucide-react'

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
import { Plus, Edit, Trash2, Save, X } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

interface ITProject {
  id: string
  title: string
  client: string
  description: string
  technologies: string
  duration: string
  year: string
  image1: string
  image2: string
  image3: string
}

export function ITProjectsManager() {
  const { toast } = useToast()
  const [projects, setProjects] = useState<ITProject[]>([])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<ITProject | null>(null)
  const [formData, setFormData] = useState<Omit<ITProject, 'id'>>({
    title: '',
    client: '',
    description: '',
    technologies: '',
    duration: '',
    year: new Date().getFullYear().toString(),
    image1: '',
    image2: '',
    image3: '',
  })

  useEffect(() => {
    loadProjects()
  }, [])

  const loadProjects = () => {
    const stored = localStorage.getItem('staybliss_it_projects')
    if (stored) {
      setProjects(JSON.parse(stored))
    }
  }

  const saveProjects = (updatedProjects: ITProject[]) => {
    localStorage.setItem('staybliss_it_projects', JSON.stringify(updatedProjects))
    setProjects(updatedProjects)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingProject) {
      // Update existing project
      const updatedProjects = projects.map((p) =>
        p.id === editingProject.id ? { ...formData, id: editingProject.id } : p
      )
      saveProjects(updatedProjects)
      toast({
        title: 'Projet mis à jour',
        description: 'Le projet a été modifié avec succès.',
      })
    } else {
      // Add new project
      const newProject: ITProject = {
        ...formData,
        id: Date.now().toString(),
      }
      saveProjects([...projects, newProject])
      toast({
        title: 'Projet ajouté',
        description: 'Le nouveau projet a été créé avec succès.',
      })
    }

    resetForm()
    setIsDialogOpen(false)
  }

  const handleEdit = (project: ITProject) => {
    setEditingProject(project)
    setFormData({
      title: project.title,
      client: project.client,
      description: project.description,
      technologies: project.technologies,
      duration: project.duration,
      year: project.year,
      image1: project.image1,
      image2: project.image2,
      image3: project.image3,
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce projet ?')) {
      const updatedProjects = projects.filter((p) => p.id !== id)
      saveProjects(updatedProjects)
      toast({
        title: 'Projet supprimé',
        description: 'Le projet a été supprimé avec succès.',
      })
    }
  }

  const resetForm = () => {
    setFormData({
      title: '',
      client: '',
      description: '',
      technologies: '',
      duration: '',
      year: new Date().getFullYear().toString(),
      image1: '',
      image2: '',
      image3: '',
    })
    setEditingProject(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Projets IT</h2>
          <p className="text-muted-foreground">Gérez vos projets et références informatiques</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open)
          if (!open) resetForm()
        }}>
          <DialogTrigger asChild>
            <Button className="gap-2 bg-gradient-primary">
              <Plus size={18} />
              Ajouter un projet
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingProject ? 'Modifier le projet' : 'Nouveau projet IT'}
              </DialogTitle>
              <DialogDescription>
                Remplissez les informations du projet informatique
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title">Titre du projet *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Application mobile e-commerce"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="client">Client *</Label>
                  <Input
                    id="client"
                    value={formData.client}
                    onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                    placeholder="Entreprise XYZ"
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
                  placeholder="Description détaillée du projet..."
                  rows={4}
                  required
                />
              </div>

              <div>
                <Label htmlFor="technologies">Technologies utilisées *</Label>
                <Input
                  id="technologies"
                  value={formData.technologies}
                  onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
                  placeholder="React, Node.js, MongoDB"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="duration">Durée</Label>
                  <Input
                    id="duration"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    placeholder="3 mois"
                  />
                </div>
                <div>
                  <Label htmlFor="year">Année</Label>
                  <Input
                    id="year"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    placeholder="2024"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <ImageUpload
                  id="image1"
                  label="Photo 1 du projet *"
                  value={formData.image1}
                  onChange={(value) => setFormData({ ...formData, image1: value })}
                  required
                />
                <ImageUpload
                  id="image2"
                  label="Photo 2 du projet"
                  value={formData.image2}
                  onChange={(value) => setFormData({ ...formData, image2: value })}
                />
                <ImageUpload
                  id="image3"
                  label="Photo 3 du projet"
                  value={formData.image3}
                  onChange={(value) => setFormData({ ...formData, image3: value })}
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
                <Button type="submit" className="bg-gradient-primary">
                  <Save size={16} className="mr-2" />
                  {editingProject ? 'Mettre à jour' : 'Créer'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Projects List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.length === 0 ? (
          <Card className="col-span-full">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Laptop size={48} className="text-muted-foreground mb-4" />
              <p className="text-muted-foreground text-center">
                Aucun projet IT pour le moment. Cliquez sur "Ajouter un projet" pour commencer.
              </p>
            </CardContent>
          </Card>
        ) : (
          projects.map((project) => (
            <Card key={project.id} className="hover-scale">
              <CardHeader>
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {project.image1 && (
                    <img
                      src={project.image1 || "/placeholder.svg"}
                      alt={`${project.title} - Photo 1`}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                  )}
                  {project.image2 && (
                    <img
                      src={project.image2 || "/placeholder.svg"}
                      alt={`${project.title} - Photo 2`}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                  )}
                  {project.image3 && (
                    <img
                      src={project.image3 || "/placeholder.svg"}
                      alt={`${project.title} - Photo 3`}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                  )}
                </div>
                <CardTitle className="line-clamp-1">{project.title}</CardTitle>
                <CardDescription className="line-clamp-1">{project.client}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-foreground/70 line-clamp-2 mb-4">
                  {project.description}
                </p>
                <div className="text-xs text-muted-foreground mb-4">
                  <p className="line-clamp-1">{project.technologies}</p>
                  {project.duration && <p>{project.duration} • {project.year}</p>}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(project)}
                    className="flex-1"
                  >
                    <Edit size={14} className="mr-1" />
                    Modifier
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(project.id)}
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
