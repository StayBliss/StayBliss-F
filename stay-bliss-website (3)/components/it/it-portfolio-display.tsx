'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Code, Users, ExternalLink, Calendar, Clock, X } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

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

interface ITReference {
  id: string
  name: string
  sector: string
  description: string
  logo: string
  website: string
  year: string
}

export function ITPortfolioDisplay() {
  const [projects, setProjects] = useState<ITProject[]>([])
  const [references, setReferences] = useState<ITReference[]>([])
  const [selectedProject, setSelectedProject] = useState<ITProject | null>(null)
  const [lightboxImage, setLightboxImage] = useState<string | null>(null)

  useEffect(() => {
    const storedProjects = localStorage.getItem('staybliss_it_projects')
    const storedReferences = localStorage.getItem('staybliss_it_references')
    
    if (storedProjects) {
      setProjects(JSON.parse(storedProjects))
    }
    if (storedReferences) {
      setReferences(JSON.parse(storedReferences))
    }
  }, [])

  return (
    <div className="w-full">
      {/* Image Lightbox */}
      <Dialog open={!!lightboxImage} onOpenChange={() => setLightboxImage(null)}>
        <DialogContent className="max-w-7xl p-0 bg-black/95">
          <div className="relative w-full h-[90vh] flex items-center justify-center">
            <img
              src={lightboxImage || ''}
              alt="Image agrandie"
              className="max-w-full max-h-full object-contain"
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 text-white hover:bg-white/20"
              onClick={() => setLightboxImage(null)}
            >
              <X size={24} />
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Project Details Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="text-3xl">{selectedProject.title}</DialogTitle>
                <DialogDescription className="text-lg">
                  Client: {selectedProject.client}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {selectedProject.image1 && (
                    <div 
                      className="aspect-video rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
                      onClick={(e) => {
                        e.stopPropagation()
                        setLightboxImage(selectedProject.image1)
                      }}
                    >
                      <img
                        src={selectedProject.image1 || "/placeholder.svg"}
                        alt={`${selectedProject.title} - Photo 1`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  {selectedProject.image2 && (
                    <div 
                      className="aspect-video rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
                      onClick={(e) => {
                        e.stopPropagation()
                        setLightboxImage(selectedProject.image2)
                      }}
                    >
                      <img
                        src={selectedProject.image2 || "/placeholder.svg"}
                        alt={`${selectedProject.title} - Photo 2`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  {selectedProject.image3 && (
                    <div 
                      className="aspect-video rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
                      onClick={(e) => {
                        e.stopPropagation()
                        setLightboxImage(selectedProject.image3)
                      }}
                    >
                      <img
                        src={selectedProject.image3 || "/placeholder.svg"}
                        alt={`${selectedProject.title} - Photo 3`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar size={18} className="text-accent" />
                      <span className="font-semibold">Année</span>
                    </div>
                    <div className="text-lg font-bold text-accent">{selectedProject.year}</div>
                  </div>
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock size={18} className="text-accent" />
                      <span className="font-semibold">Durée</span>
                    </div>
                    <div className="text-lg font-bold text-accent">{selectedProject.duration}</div>
                  </div>
                  <div className="bg-muted/50 p-4 rounded-lg col-span-2 md:col-span-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Code size={18} className="text-accent" />
                      <span className="font-semibold">Technologies</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {selectedProject.technologies.split(',').map((tech, idx) => (
                        <Badge key={idx} variant="outline">
                          {tech.trim()}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-3">Description du projet</h3>
                  <p className="text-muted-foreground leading-relaxed">{selectedProject.description}</p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Tabs defaultValue="projects" className="w-full">
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
          <TabsTrigger value="projects" className="gap-2">
            <Code size={16} />
            Nos Projets
          </TabsTrigger>
          <TabsTrigger value="references" className="gap-2">
            <Users size={16} />
            Nos Références
          </TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="mt-0">
          {projects.length === 0 ? (
            <div className="text-center py-16">
              <Code size={48} className="mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground text-lg">
                Nos projets seront bientôt disponibles
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <Card 
                  key={project.id} 
                  className="hover-scale overflow-hidden cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="relative h-48 overflow-hidden">
                    {project.image1 && (
                      <img
                        src={project.image1 || "/placeholder.svg"}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary">{project.year}</Badge>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="line-clamp-1">{project.title}</CardTitle>
                    <CardDescription>{project.client}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {project.technologies.split(',').map((tech, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {tech.trim()}
                        </Badge>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Durée: {project.duration}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="references" className="mt-0">
          {references.length === 0 ? (
            <div className="text-center py-16">
              <Users size={48} className="mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground text-lg">
                Nos références seront bientôt disponibles
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {references.map((reference) => (
                <Card key={reference.id} className="hover-scale text-center">
                  <CardHeader>
                    <div className="w-full h-32 flex items-center justify-center mb-4">
                      {reference.logo ? (
                        <img
                          src={reference.logo || "/placeholder.svg"}
                          alt={reference.name}
                          className="max-w-full max-h-full object-contain"
                        />
                      ) : (
                        <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center">
                          <Users size={40} className="text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    <CardTitle className="text-lg">{reference.name}</CardTitle>
                    <CardDescription>{reference.sector}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-3">
                      {reference.description}
                    </p>
                    {reference.website && (
                      <a
                        href={reference.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-accent hover:underline"
                      >
                        Visiter le site
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
