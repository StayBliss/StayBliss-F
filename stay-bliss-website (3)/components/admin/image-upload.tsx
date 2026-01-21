'use client'

import React from "react"

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Upload, X, ImageIcon } from 'lucide-react'

interface ImageUploadProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  required?: boolean
  placeholder?: string
}

export function ImageUpload({ id, label, value, onChange, required, placeholder }: ImageUploadProps) {
  const [preview, setPreview] = useState<string>(value)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Convert to base64 for preview and storage
      const reader = new FileReader()
      reader.onloadend = () => {
        const base64String = reader.result as string
        setPreview(base64String)
        onChange(base64String)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleUrlChange = (url: string) => {
    onChange(url)
    setPreview(url)
  }

  const clearImage = () => {
    onChange('')
    setPreview('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      
      {preview && (
        <div className="relative w-full h-32 bg-muted rounded-lg overflow-hidden group">
          <img
            src={preview || "/placeholder.svg"}
            alt="Preview"
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={clearImage}
            className="absolute top-2 right-2 p-1 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <X size={16} />
          </button>
        </div>
      )}

      <div className="flex gap-2">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
          id={`${id}-file`}
        />
        <Button
          type="button"
          variant="outline"
          onClick={() => fileInputRef.current?.click()}
          className="flex-1"
        >
          <Upload size={16} className="mr-2" />
          Upload Image
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            const url = prompt('Entrez l\'URL de l\'image:')
            if (url) handleUrlChange(url)
          }}
          className="flex-1"
        >
          <ImageIcon size={16} className="mr-2" />
          URL
        </Button>
      </div>

      <Input
        id={id}
        type="url"
        value={value}
        onChange={(e) => handleUrlChange(e.target.value)}
        placeholder={placeholder || "https://example.com/image.jpg"}
        required={required}
        className="text-xs"
      />
      
      {required && (
        <p className="text-xs text-muted-foreground">* Image requise</p>
      )}
    </div>
  )
}
