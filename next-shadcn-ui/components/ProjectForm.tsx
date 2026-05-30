"use client"

import { useState, type FormEvent } from "react"
import { Alert } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectItem } from "@/components/ui/select"

export interface ProjectFormValues {
  title: string
  description: string
  category: string
  priority: string
  members: string
  dueDate: string
}

const emptyProjectForm: ProjectFormValues = {
  title: "",
  description: "",
  category: "",
  priority: "",
  members: "",
  dueDate: "",
}

export function ProjectForm({ onCreate }: { onCreate: (project: ProjectFormValues) => void }) {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState<ProjectFormValues>(emptyProjectForm)
  const [error, setError] = useState("")

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    // TAREA-01-ALERT: validacion de formulario usando Alert de shadcn/ui.
    if (!formData.title || !formData.category || !formData.priority || !formData.dueDate) {
      setError("Por favor completa todos los campos requeridos.")
      return
    }

    setError("")
    onCreate(formData)
    setFormData(emptyProjectForm)
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="secondary">Nuevo Proyecto</Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Crear Nuevo Proyecto</DialogTitle>
            <DialogDescription>Completa la informacion del proyecto y guarda los cambios.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 px-5 py-4">
            {error ? <Alert title="Error" description={error} variant="destructive" /> : null}
            <div className="grid gap-1.5">
              <Label htmlFor="project-title">Nombre del Proyecto</Label>
              <Input
                id="project-title"
                value={formData.title}
                onChange={(event) => setFormData({ ...formData, title: event.target.value })}
                placeholder="Mi Proyecto Increible"
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="project-description">Descripcion</Label>
              <Input
                id="project-description"
                value={formData.description}
                onChange={(event) => setFormData({ ...formData, description: event.target.value })}
                placeholder="Breve descripcion del proyecto"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-1.5">
                <Label htmlFor="project-category">Categoria</Label>
                <Select id="project-category" value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                  <SelectItem value="">Selecciona una categoria</SelectItem>
                  <SelectItem value="web">Desarrollo Web</SelectItem>
                  <SelectItem value="mobile">Desarrollo Mobile</SelectItem>
                  <SelectItem value="design">Diseno</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                  <SelectItem value="other">Otro</SelectItem>
                </Select>
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="project-priority">Prioridad</Label>
                <Select id="project-priority" value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value })}>
                  <SelectItem value="">Selecciona la prioridad</SelectItem>
                  <SelectItem value="Baja">Baja</SelectItem>
                  <SelectItem value="Media">Media</SelectItem>
                  <SelectItem value="Alta">Alta</SelectItem>
                  <SelectItem value="Urgente">Urgente</SelectItem>
                </Select>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-1.5">
                {/* TAREA-02-PROYECTOS: campo para miembros del equipo. */}
                <Label htmlFor="project-members">Miembros del equipo</Label>
                <Input
                  id="project-members"
                  value={formData.members}
                  onChange={(event) => setFormData({ ...formData, members: event.target.value })}
                  placeholder="Maria, Juan, Ana"
                />
              </div>
              <div className="grid gap-1.5">
                {/* TAREA-01-CALENDAR: fecha del proyecto con Calendar de shadcn/ui. */}
                <Label htmlFor="project-due-date">Fecha de entrega</Label>
                <Calendar id="project-due-date" value={formData.dueDate} onChange={(value) => setFormData({ ...formData, dueDate: value })} />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button type="submit">Crear Proyecto</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
