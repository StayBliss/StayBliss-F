'use client'

import React from "react"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Building2, Laptop, Users, Lock } from 'lucide-react'
import { ITProjectsManager } from '@/components/admin/it-projects-manager'
import { ITReferencesManager } from '@/components/admin/it-references-manager'
import { ConciergeriePropertiesManager } from '@/components/admin/conciergerie-properties-manager'

export function AdminModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (username === 'admin' && password === 'staybliss2024') {
      setIsAuthenticated(true)
      setError('')
    } else {
      setError('Identifiants incorrects')
    }
  }

  const handleClose = () => {
    setIsOpen(false)
    setIsAuthenticated(false)
    setUsername('')
    setPassword('')
    setError('')
  }

  return (
    <>
      <button
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          setIsOpen(true)
        }}
        className="fixed bottom-4 right-4 z-50 flex items-center gap-2 px-4 py-2 bg-gradient-primary text-white rounded-md shadow-lg hover:opacity-90 transition-opacity font-medium"
      >
        <Lock size={16} />
        Admin
      </button>

      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          {!isAuthenticated ? (
            <>
              <DialogHeader>
                <DialogTitle>Administration Stay Bliss</DialogTitle>
                <DialogDescription>
                  Connectez-vous pour gérer le contenu du site
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleLogin} className="space-y-4 mt-4">
                <div>
                  <Label htmlFor="admin-username">Nom d'utilisateur</Label>
                  <Input
                    id="admin-username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="admin"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="admin-password">Mot de passe</Label>
                  <Input
                    id="admin-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                  />
                </div>
                {error && (
                  <p className="text-sm text-red-500">{error}</p>
                )}
                <Button type="submit" className="w-full bg-gradient-primary">
                  Se connecter
                </Button>
              </form>
            </>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle>Tableau de bord administrateur</DialogTitle>
                <DialogDescription>
                  Gérez vos projets, références et biens
                </DialogDescription>
              </DialogHeader>
              <Tabs defaultValue="it" className="mt-4">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="it" className="gap-2">
                    <Laptop size={16} />
                    Projets IT
                  </TabsTrigger>
                  <TabsTrigger value="references" className="gap-2">
                    <Users size={16} />
                    Références IT
                  </TabsTrigger>
                  <TabsTrigger value="conciergerie" className="gap-2">
                    <Building2 size={16} />
                    Biens Conciergerie
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="it" className="mt-4">
                  <ITProjectsManager />
                </TabsContent>

                <TabsContent value="references" className="mt-4">
                  <ITReferencesManager />
                </TabsContent>

                <TabsContent value="conciergerie" className="mt-4">
                  <ConciergeriePropertiesManager />
                </TabsContent>
              </Tabs>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
