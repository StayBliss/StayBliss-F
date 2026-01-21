'use client'

import React from "react"

import { useState, useEffect } from 'react'
import { Plus, Pencil, Trash2, ExternalLink } from 'lucide-react'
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

interface Project {
  id: string
  title: string
  description: string
  technologies: string
  imageUrl: string
  projectUrl: string
  date: string
}

export function ProjectsManager() {
  const [projects, setProjects] = useState<Project[]>([])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    technologies: '',
    imageUrl: '',
    projectUrl: '',
  })

  useEffect(() => {
    const stored = localStorage.getItem('staybliss_projects')
    if (stored) {
      setProjects(JSON.parse(stored))
    }
  }, [])

  const saveProjects = (newProjects: Project[]) => {
    localStorage.setItem('staybliss_projects', JSON.stringify(newProjects))
    setProjects(newProjects)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingProject) {
      const updated = projects.map((p) =>
        p.id === editingProject.id ? { ...editingProject, ...formData } : p
      )
      saveProjects(updated)
    } else {
      const newProject: Project = {
        id: Date.now().toString(),
        ...formData,
        date: new Date().toLocaleDateString('fr-FR'),
      }
      saveProjects([...projects, newProject])
    }

    setFormData({ title: '', description: '', technologies: '', imageUrl: '', projectUrl: '' })
    setEditingProject(null)
    setIsDialogOpen(false)
  }

  const handleEdit = (project: Project) => {
    setEditingProject(project)
    setFormData({
      title: project.title,
      description: project.description,
      technologies: project.technologies,
      imageUrl: project.imageUrl,
      projectUrl: project.projectUrl,
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce projet ?')) {
      saveProjects(projects.filter((p) => p.id !== id))
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-2xl font-bold">Nos Réalisations</h3>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-accent hover:bg-accent/90">
              <Plus className="mr-2" size={18} />
              Ajouter un projet
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingProject ? 'Modifier le projet' : 'Nouveau projet'}</DialogTitle>
              <DialogDescription>
                Ajoutez les détails de votre projet IT
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="title">Titre du projet *</Label>
                <Input
                  id="title"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Ex: Site e-commerce pour startup"
                />
              </div>
              <div>
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Décrivez le projet et ses objectifs..."
                  rows={4}
                />
              </div>
              <div>
                <Label htmlFor="technologies">Technologies utilisées *</Label>
                <Input
                  id="technologies"
                  required
                  value={formData.technologies}
                  onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
                  placeholder="Ex: React, Node.js, MongoDB"
                />
              </div>
              <div>
                <Label htmlFor="imageUrl">URL de l'image</Label>
                <Input
                  id="imageUrl"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  placeholder="https://example.com/image.jpg"
                />
              </div>
              <div>
                <Label htmlFor="projectUrl">URL du projet</Label>
                <Input
                  id="projectUrl"
                  value={formData.projectUrl}
                  onChange={(e) => setFormData({ ...formData, projectUrl: e.target.value })}
                  placeholder="https://example.com"
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit" className="flex-1 bg-accent hover:bg-accent/90">
                  {editingProject ? 'Mettre à jour' : 'Ajouter'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsDialogOpen(false)
                    setEditingProject(null)
                    setFormData({ title: '', description: '', technologies: '', imageUrl: '', projectUrl: '' })
                  }}
                >
                  Annuler
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-16 bg-card rounded-lg border border-border">
          <p className="text-muted-foreground mb-4">Aucun projet ajouté pour le moment</p>
          <Button onClick={() => setIsDialogOpen(true)} variant="outline">
            <Plus className="mr-2" size={18} />
            Ajouter votre premier projet
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="bg-card rounded-lg border border-border overflow-hidden group">
              <div className="aspect-video bg-muted relative overflow-hidden">
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    Pas d'image
                  </div>
                )}
              </div>
              <div className="p-6">
                <h4 className="text-xl font-semibold mb-2">{project.title}</h4>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-3">{project.description}</p>
                <div className="text-xs text-accent font-medium mb-4">{project.technologies}</div>
                <div className="text-xs text-muted-foreground mb-4">{project.date}</div>
                <div className="flex gap-2">
                  {project.projectUrl && (
                    <Button asChild size="sm" variant="outline" className="flex-1 bg-transparent">
                      <a href={project.projectUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink size={14} className="mr-1" />
                        Voir
                      </a>
                    </Button>
                  )}
                  <Button size="sm" variant="outline" onClick={() => handleEdit(project)}>
                    <Pencil size={14} />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleDelete(project.id)}>
                    <Trash2 size={14} />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
