'use client'

import React from "react"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'
import { Code, Laptop, Cloud, Shield, Smartphone, Globe, Database, Cpu, Plus, Edit, Trash2, ExternalLink } from 'lucide-react'
import Link from 'next/link'

interface Project {
  id: string
  title: string
  category: string
  description: string
  technologies: string[]
  image: string
  link?: string
  year: string
}

export default function ITPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const { toast } = useToast()

  // Load projects from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('stay-bliss-projects')
    if (stored) {
      setProjects(JSON.parse(stored))
    } else {
      // Default projects
      const defaultProjects: Project[] = [
        {
          id: '1',
          title: 'Plateforme E-commerce',
          category: 'Web Development',
          description: 'Développement d\'une plateforme e-commerce complète avec gestion des stocks, paiement en ligne et tableau de bord admin.',
          technologies: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL'],
          image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/27d89474-d9d7-4eff-949c-d97ca04d258d.png',
          year: '2024'
        },
        {
          id: '2',
          title: 'Application Mobile Banking',
          category: 'Mobile Development',
          description: 'Application mobile de gestion bancaire sécurisée avec authentification biométrique et suivi en temps réel.',
          technologies: ['React Native', 'Node.js', 'MongoDB', 'AWS'],
          image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/3cea3368-2831-484a-86fa-abf60b5e4543.png',
          year: '2024'
        },
        {
          id: '3',
          title: 'Système CRM Entreprise',
          category: 'Enterprise Software',
          description: 'Solution CRM personnalisée pour gestion des clients, pipeline de ventes et reporting avancé.',
          technologies: ['Vue.js', 'Python', 'Django', 'MySQL'],
          image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/b26817f0-0234-470a-9b3b-bee217924a30.png',
          year: '2023'
        },
        {
          id: '4',
          title: 'Infrastructure Cloud',
          category: 'Cloud Solutions',
          description: 'Migration et optimisation d\'infrastructure cloud avec haute disponibilité et scalabilité automatique.',
          technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
          image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/3870a9b0-fda9-48ec-bcad-e4d906ef04db.png',
          year: '2023'
        }
      ]
      setProjects(defaultProjects)
      localStorage.setItem('stay-bliss-projects', JSON.stringify(defaultProjects))
    }
  }, [])

  // Save projects to localStorage
  const saveProjects = (updatedProjects: Project[]) => {
    setProjects(updatedProjects)
    localStorage.setItem('stay-bliss-projects', JSON.stringify(updatedProjects))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    
    const project: Project = {
      id: editingProject?.id || Date.now().toString(),
      title: formData.get('title') as string,
      category: formData.get('category') as string,
      description: formData.get('description') as string,
      technologies: (formData.get('technologies') as string).split(',').map(t => t.trim()),
      image: formData.get('image') as string || 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/bcf47fcf-6b48-43e2-baef-05b492922376.png',
      link: formData.get('link') as string,
      year: formData.get('year') as string
    }

    if (editingProject) {
      const updated = projects.map(p => p.id === editingProject.id ? project : p)
      saveProjects(updated)
      toast({ title: 'Projet mis à jour avec succès !' })
    } else {
      saveProjects([...projects, project])
      toast({ title: 'Projet ajouté avec succès !' })
    }

    setIsOpen(false)
    setEditingProject(null)
    e.currentTarget.reset()
  }

  const handleEdit = (project: Project) => {
    setEditingProject(project)
    setIsOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce projet ?')) {
      const updated = projects.filter(p => p.id !== id)
      saveProjects(updated)
      toast({ title: 'Projet supprimé avec succès !' })
    }
  }

  const services = [
    {
      icon: Code,
      title: 'Développement Web',
      description: 'Sites web modernes et applications web progressives sur mesure'
    },
    {
      icon: Smartphone,
      title: 'Applications Mobile',
      description: 'Apps iOS et Android natives et cross-platform performantes'
    },
    {
      icon: Cloud,
      title: 'Solutions Cloud',
      description: 'Architecture cloud scalable et migration vers AWS, Azure, GCP'
    },
    {
      icon: Shield,
      title: 'Cybersécurité',
      description: 'Audit de sécurité, conformité RGPD et protection des données'
    },
    {
      icon: Database,
      title: 'Data Engineering',
      description: 'Big Data, BI, analytics et visualisation de données'
    },
    {
      icon: Cpu,
      title: 'IA & Machine Learning',
      description: 'Intégration d\'intelligence artificielle et automatisation'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-indigo-600 via-purple-700 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-white/20 text-white border-white/30">
              Pôle IT Solutions
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Innovation technologique au service de votre business
            </h1>
            <p className="text-xl text-indigo-100 mb-8 text-pretty">
              Développement sur mesure, conseil stratégique et expertise technique pour transformer vos idées en solutions digitales performantes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#portfolio">
                <Button size="lg" className="bg-white text-indigo-700 hover:bg-indigo-50 w-full sm:w-auto">
                  Voir nos réalisations
                </Button>
              </Link>
              <Link href="/devis">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 w-full sm:w-auto bg-transparent">
                  Demander un devis
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nos Expertises IT</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Des solutions complètes pour tous vos besoins technologiques
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card key={index} className="border-2 hover:border-indigo-300 transition-all hover:shadow-lg">
                <CardHeader>
                  <Icon className="h-10 w-10 text-indigo-600 mb-3" />
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="bg-slate-50 py-20">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Portfolio de Projets</h2>
              <p className="text-lg text-muted-foreground text-pretty">
                Découvrez nos réalisations et références clients
              </p>
            </div>
            
            <Dialog open={isOpen} onOpenChange={(open) => {
              setIsOpen(open)
              if (!open) setEditingProject(null)
            }}>
              <DialogTrigger asChild>
                <Button className="bg-indigo-600 hover:bg-indigo-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Ajouter un projet
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>
                    {editingProject ? 'Modifier le projet' : 'Ajouter un nouveau projet'}
                  </DialogTitle>
                  <DialogDescription>
                    Renseignez les informations du projet pour l'ajouter au portfolio
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="title">Titre du projet *</Label>
                    <Input 
                      id="title" 
                      name="title" 
                      required 
                      defaultValue={editingProject?.title}
                      placeholder="Ex: Plateforme E-commerce"
                    />
                  </div>
                  <div>
                    <Label htmlFor="category">Catégorie *</Label>
                    <Input 
                      id="category" 
                      name="category" 
                      required 
                      defaultValue={editingProject?.category}
                      placeholder="Ex: Web Development"
                    />
                  </div>
                  <div>
                    <Label htmlFor="description">Description *</Label>
                    <Textarea 
                      id="description" 
                      name="description" 
                      required 
                      defaultValue={editingProject?.description}
                      rows={4}
                      placeholder="Décrivez le projet en détail..."
                    />
                  </div>
                  <div>
                    <Label htmlFor="technologies">Technologies (séparées par des virgules) *</Label>
                    <Input 
                      id="technologies" 
                      name="technologies" 
                      required 
                      defaultValue={editingProject?.technologies.join(', ')}
                      placeholder="Ex: React, Node.js, MongoDB"
                    />
                  </div>
                  <div>
                    <Label htmlFor="year">Année *</Label>
                    <Input 
                      id="year" 
                      name="year" 
                      required 
                      defaultValue={editingProject?.year}
                      placeholder="Ex: 2024"
                    />
                  </div>
                  <div>
                    <Label htmlFor="image">URL de l'image</Label>
                    <Input 
                      id="image" 
                      name="image" 
                      type="url"
                      defaultValue={editingProject?.image}
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>
                  <div>
                    <Label htmlFor="link">Lien du projet (optionnel)</Label>
                    <Input 
                      id="link" 
                      name="link" 
                      type="url"
                      defaultValue={editingProject?.link}
                      placeholder="https://example.com"
                    />
                  </div>
                  <div className="flex gap-2 justify-end">
                    <Button type="button" variant="outline" onClick={() => {
                      setIsOpen(false)
                      setEditingProject(null)
                    }}>
                      Annuler
                    </Button>
                    <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700">
                      {editingProject ? 'Mettre à jour' : 'Ajouter'}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {projects.length === 0 ? (
            <div className="text-center py-12">
              <Globe className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Aucun projet pour le moment</h3>
              <p className="text-muted-foreground mb-4">Ajoutez votre premier projet pour commencer</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {projects.map((project) => (
                <Card key={project.id} className="overflow-hidden hover:shadow-xl transition-shadow">
                  <img 
                    src={project.image || "/placeholder.svg"}
                    alt={`${project.title} project showcase`}
                    className="w-full h-56 object-cover"
                  />
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="secondary">{project.category}</Badge>
                      <span className="text-sm text-muted-foreground">{project.year}</span>
                    </div>
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                    <CardDescription className="text-sm line-clamp-2">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="flex gap-2">
                    {project.link && (
                      <Button variant="outline" size="sm" asChild className="flex-1 bg-transparent">
                        <a href={project.link} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Voir le projet
                        </a>
                      </Button>
                    )}
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleEdit(project)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleDelete(project.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Technologies */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technologies que nous maîtrisons</h2>
          <p className="text-lg text-muted-foreground">
            Stack technique moderne et éprouvée
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'AWS', 'Docker', 'PostgreSQL'].map((tech) => (
              <div key={tech} className="bg-white border rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                <div className="font-semibold text-lg">{tech}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Un projet IT en tête ?
          </h2>
          <p className="text-xl mb-8 text-indigo-100 max-w-2xl mx-auto text-pretty">
            Discutons de vos besoins et transformons vos idées en solutions concrètes
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/devis">
              <Button size="lg" className="bg-white text-indigo-700 hover:bg-indigo-50 w-full sm:w-auto">
                Obtenir un devis gratuit
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 w-full sm:w-auto bg-transparent">
                Nous contacter
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
