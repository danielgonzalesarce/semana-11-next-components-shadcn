"use client"

import { useEffect, useMemo, useState, type ReactNode } from "react"
import { Alert } from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Pagination } from "@/components/ui/pagination"
import { ProjectForm, type ProjectFormValues } from "@/components/ProjectForm"
import { Select, SelectItem } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TasksTable } from "@/components/TasksTable"

type Project = {
  id: string
  title: string
  description: string
  status: "Planificado" | "En progreso" | "En revision" | "Completado"
  progress: number
  members: string
  category: string
  priority: "Baja" | "Media" | "Alta" | "Urgente"
  dueDate: string
}

type TeamMember = {
  userId: string
  role: string
  name: string
  email: string
  position: string
  birthdate: string
  phone: string
  projectId: string
  isActive: boolean
}

type Task = {
  id: string
  description: string
  projectId: string
  status: "Pendiente" | "En progreso" | "En revision" | "Completado"
  priority: "Baja" | "Media" | "Alta" | "Urgente"
  userId: string
  dateline: string
}

type MemberForm = Omit<TeamMember, "userId" | "isActive">
type TaskForm = Omit<Task, "id">

const emptyMemberForm: MemberForm = {
  role: "",
  name: "",
  email: "",
  position: "",
  birthdate: "",
  phone: "",
  projectId: "",
}

const emptyTaskForm: TaskForm = {
  description: "",
  projectId: "",
  status: "Pendiente",
  priority: "Media",
  userId: "",
  dateline: "",
}

const initialProjects: Project[] = [
  {
    id: "p1",
    title: "E-commerce Platform",
    description: "Plataforma de comercio electronico con Next.js",
    status: "En progreso",
    progress: 65,
    members: "Maria Garcia, Juan Perez",
    category: "web",
    priority: "Alta",
    dueDate: "2026-06-18",
  },
  {
    id: "p2",
    title: "Mobile App",
    description: "Aplicacion movil con React Native",
    status: "En revision",
    progress: 90,
    members: "Ana Lopez",
    category: "mobile",
    priority: "Media",
    dueDate: "2026-07-04",
  },
  {
    id: "p3",
    title: "Dashboard Analytics",
    description: "Panel de analisis con metricas de negocio",
    status: "Planificado",
    progress: 20,
    members: "Laura Torres",
    category: "data",
    priority: "Baja",
    dueDate: "2026-07-20",
  },
]

const initialTeam: TeamMember[] = [
  {
    userId: "u1",
    role: "Frontend Developer",
    name: "Maria Garcia",
    email: "maria@example.com",
    position: "React Engineer",
    birthdate: "1994-03-12",
    phone: "+51 987 654 321",
    projectId: "p1",
    isActive: true,
  },
  {
    userId: "u2",
    role: "Backend Developer",
    name: "Juan Perez",
    email: "juan@example.com",
    position: "Node.js Engineer",
    birthdate: "1991-07-04",
    phone: "+51 912 345 678",
    projectId: "p1",
    isActive: true,
  },
  {
    userId: "u3",
    role: "UI/UX Designer",
    name: "Ana Lopez",
    email: "ana@example.com",
    position: "Product Designer",
    birthdate: "1996-11-22",
    phone: "+51 913 222 333",
    projectId: "p2",
    isActive: false,
  },
]

const initialTasks: Task[] = [
  {
    id: "t1",
    description: "Configurar endpoints de API",
    projectId: "p1",
    status: "En progreso",
    priority: "Alta",
    userId: "u2",
    dateline: "2026-06-08",
  },
  {
    id: "t2",
    description: "Disenar mockups de la pagina principal",
    projectId: "p3",
    status: "Pendiente",
    priority: "Media",
    userId: "u1",
    dateline: "2026-06-12",
  },
  {
    id: "t3",
    description: "Revision de accesibilidad",
    projectId: "p2",
    status: "En revision",
    priority: "Baja",
    userId: "u3",
    dateline: "2026-06-15",
  },
  {
    id: "t4",
    description: "Documentar flujo de despliegue",
    projectId: "p1",
    status: "Completado",
    priority: "Media",
    userId: "u2",
    dateline: "2026-06-01",
  },
  {
    id: "t5",
    description: "Preparar reporte de KPIs",
    projectId: "p3",
    status: "Pendiente",
    priority: "Urgente",
    userId: "u1",
    dateline: "2026-06-22",
  },
]

const pageSize = 4

export default function DashboardPage() {
  const [projects, setProjects] = useState<Project[]>(initialProjects)
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(initialTeam)
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [taskPage, setTaskPage] = useState(1)
  const [taskForm, setTaskForm] = useState<TaskForm>(emptyTaskForm)
  const [editingTaskId, setEditingTaskId] = useState("")
  const [taskError, setTaskError] = useState("")
  const [memberForm, setMemberForm] = useState<MemberForm>(emptyMemberForm)
  const [editingMemberId, setEditingMemberId] = useState("")
  const [memberError, setMemberError] = useState("")
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [themeDark, setThemeDark] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [autoReports, setAutoReports] = useState(true)
  const [defaultTaskView, setDefaultTaskView] = useState("Lista")
  const [maintenanceDate, setMaintenanceDate] = useState("2026-06-30")
  const [companyName, setCompanyName] = useState("Tecsup Labs")
  const [settingsError, setSettingsError] = useState("")
  const [settingsMessage, setSettingsMessage] = useState("")
  const [saving, setSaving] = useState(false)

  // TAREA-06-RESUMEN: metricas calculadas desde los datos en memoria.
  const metrics = useMemo(() => {
    const totalProjects = projects.length
    const totalMembers = teamMembers.length
    const activeMembers = teamMembers.filter((member) => member.isActive).length
    const totalTasks = tasks.length
    const pendingTasks = tasks.filter((task) => task.status === "Pendiente").length
    const completedTasks = tasks.filter((task) => task.status === "Completado").length
    const averageProgress = Math.round(projects.reduce((sum, project) => sum + project.progress, 0) / Math.max(totalProjects, 1))

    return { totalProjects, totalMembers, activeMembers, totalTasks, pendingTasks, completedTasks, averageProgress }
  }, [projects, teamMembers, tasks])

  const totalTaskPages = Math.max(1, Math.ceil(tasks.length / pageSize))
  const paginatedTasks = tasks.slice((taskPage - 1) * pageSize, taskPage * pageSize)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", themeDark)
  }, [themeDark])

  // TAREA-02-PROYECTOS: creacion finalizada con miembros del equipo.
  const handleCreateProject = (data: ProjectFormValues) => {
    const memberCount = data.members.split(",").filter(Boolean).length

    setProjects((current) => [
      ...current,
      {
        id: `p${Date.now()}`,
        title: data.title,
        description: data.description || "Proyecto creado desde el dashboard",
        status: "Planificado",
        progress: 0,
        members: data.members || "Sin miembros asignados",
        category: data.category,
        priority: data.priority as Project["priority"],
        dueDate: data.dueDate,
      },
    ])

    if (memberCount > 0) {
      setSettingsMessage(`Proyecto creado con ${memberCount} miembro(s) registrados en el campo equipo.`)
    }
  }

  // TAREA-02-PROYECTOS: detalle y eliminacion de proyectos.
  const handleShowProjectDetails = (project: Project) => {
    setSelectedProject(project)
    setDetailsOpen(true)
  }

  const handleDeleteProject = (projectId: string) => {
    setProjects((current) => current.filter((project) => project.id !== projectId))
    setTeamMembers((current) => current.map((member) => (member.projectId === projectId ? { ...member, projectId: "" } : member)))
    setTasks((current) => current.filter((task) => task.projectId !== projectId))
    setTaskPage(1)
  }

  // TAREA-03-EQUIPO: CRUD completo de miembros.
  const handleSaveMember = () => {
    if (!memberForm.name || !memberForm.email || !memberForm.role || !memberForm.position) {
      setMemberError("Completa nombre, email, rol y puesto antes de guardar.")
      return
    }

    if (editingMemberId) {
      setTeamMembers((current) =>
        current.map((member) => (member.userId === editingMemberId ? { ...member, ...memberForm } : member)),
      )
    } else {
      setTeamMembers((current) => [
        ...current,
        {
          userId: `u${Date.now()}`,
          ...memberForm,
          birthdate: memberForm.birthdate || "1990-01-01",
          phone: memberForm.phone || "+51 900 000 000",
          isActive: true,
        },
      ])
    }

    setMemberForm(emptyMemberForm)
    setEditingMemberId("")
    setMemberError("")
  }

  const handleEditMember = (member: TeamMember) => {
    const { userId: _userId, isActive: _isActive, ...formValues } = member
    setMemberForm(formValues)
    setEditingMemberId(member.userId)
    setMemberError("")
  }

  const handleDeleteMember = (userId: string) => {
    setTeamMembers((current) => current.filter((member) => member.userId !== userId))
    setTasks((current) => current.map((task) => (task.userId === userId ? { ...task, userId: "" } : task)))
    if (editingMemberId === userId) {
      setEditingMemberId("")
      setMemberForm(emptyMemberForm)
    }
  }

  const handleToggleMember = (userId: string) => {
    setTeamMembers((current) => current.map((member) => (member.userId === userId ? { ...member, isActive: !member.isActive } : member)))
  }

  // TAREA-04-TAREAS: CRUD completo de tareas con paginacion.
  const handleSaveTask = () => {
    if (!taskForm.description || !taskForm.projectId || !taskForm.userId || !taskForm.dateline) {
      setTaskError("Completa descripcion, proyecto, responsable y fecha limite.")
      return
    }

    if (editingTaskId) {
      setTasks((current) => current.map((task) => (task.id === editingTaskId ? { ...task, ...taskForm } : task)))
    } else {
      setTasks((current) => [{ id: `t${Date.now()}`, ...taskForm }, ...current])
      setTaskPage(1)
    }

    setTaskForm(emptyTaskForm)
    setEditingTaskId("")
    setTaskError("")
  }

  const handleEditTask = (task: Task) => {
    const { id: _id, ...formValues } = task
    setTaskForm(formValues)
    setEditingTaskId(task.id)
    setTaskError("")
  }

  const handleDeleteTask = (taskId: string) => {
    const nextTasks = tasks.filter((task) => task.id !== taskId)
    setTasks(nextTasks)
    setTaskPage(Math.min(taskPage, Math.max(1, Math.ceil(nextTasks.length / pageSize))))
  }

  // TAREA-05-CONFIG: formulario de configuracion y simulacion de guardado.
  const handleSaveSettings = () => {
    if (!companyName || !maintenanceDate) {
      setSettingsError("Completa el nombre de la organizacion y la fecha de mantenimiento.")
      setSettingsMessage("")
      return
    }

    setSaving(true)
    setSettingsError("")
    setSettingsMessage("")

    setTimeout(() => {
      setSaving(false)
      setSettingsMessage("Configuracion guardada correctamente en memoria.")
    }, 1000)
  }

  const getProjectTitle = (projectId: string) => projects.find((project) => project.id === projectId)?.title || "Sin proyecto"

  return (
    <main className="min-h-screen bg-background p-4 text-foreground md:p-8">
      <div className="mx-auto max-w-7xl space-y-5">
        <section className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold">Dashboard de Proyectos</h1>
              <p className="mt-2 text-sm text-muted-foreground">Gestion en memoria con proyectos, equipo, tareas, configuracion y resumen.</p>
            </div>
            <ProjectForm onCreate={handleCreateProject} />
          </div>
        </section>

        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Resumen</TabsTrigger>
            <TabsTrigger value="projects">Proyectos</TabsTrigger>
            <TabsTrigger value="team">Equipo</TabsTrigger>
            <TabsTrigger value="tasks">Tareas</TabsTrigger>
            <TabsTrigger value="settings">Configuracion</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-5">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {[
                ["Proyectos", metrics.totalProjects, "Registrados en memoria"],
                ["Miembros activos", metrics.activeMembers, `${metrics.totalMembers} miembros totales`],
                ["Tareas pendientes", metrics.pendingTasks, `${metrics.totalTasks} tareas registradas`],
                ["Avance promedio", `${metrics.averageProgress}%`, `${metrics.completedTasks} tareas completadas`],
              ].map(([title, value, description]) => (
                <Card key={title}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {title}
                      <Badge>{value}</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Actividad reciente</CardTitle>
                <CardDescription>Datos generados desde el estado actual del dashboard.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {tasks.slice(0, 4).map((task) => (
                  <div key={task.id} className="flex items-center gap-3 rounded-xl border border-border bg-background p-3">
                    <Avatar>
                      <AvatarFallback>{task.description.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{task.description}</p>
                      <p className="text-sm text-muted-foreground">{getProjectTitle(task.projectId)} - {task.status}</p>
                    </div>
                    <Badge variant={task.priority === "Urgente" ? "destructive" : "secondary"}>{task.priority}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="projects" className="space-y-5">
            <div className="grid gap-4 lg:grid-cols-3">
              {projects.map((project) => (
                <Card key={project.id}>
                  <CardHeader>
                    <CardTitle className="flex items-start justify-between gap-3">
                      <span>{project.title}</span>
                      <Badge variant={project.priority === "Alta" || project.priority === "Urgente" ? "destructive" : "secondary"}>{project.priority}</Badge>
                    </CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2 text-sm">
                      <p><span className="text-muted-foreground">Estado:</span> {project.status}</p>
                      <p><span className="text-muted-foreground">Miembros:</span> {project.members}</p>
                      <p><span className="text-muted-foreground">Entrega:</span> {project.dueDate}</p>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div className="h-full bg-primary" style={{ width: `${project.progress}%` }} />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button type="button" variant="outline" onClick={() => handleShowProjectDetails(project)}>Ver detalles</Button>
                      <Button type="button" variant="destructive" onClick={() => handleDeleteProject(project.id)}>Eliminar</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="team" className="space-y-5">
            <Card>
              <CardHeader>
                <CardTitle>CRUD de miembros del equipo</CardTitle>
                <CardDescription>Campos: userId, role, name, email, position, birthdate, phone, projectId, isActive.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                {memberError ? <Alert title="Validacion" description={memberError} variant="destructive" /> : null}
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  <Field id="member-name" label="Nombre">
                    <Input id="member-name" value={memberForm.name} onChange={(event) => setMemberForm({ ...memberForm, name: event.target.value })} />
                  </Field>
                  <Field id="member-email" label="Email">
                    <Input id="member-email" type="email" value={memberForm.email} onChange={(event) => setMemberForm({ ...memberForm, email: event.target.value })} />
                  </Field>
                  <Field id="member-role" label="Rol">
                    <Input id="member-role" value={memberForm.role} onChange={(event) => setMemberForm({ ...memberForm, role: event.target.value })} />
                  </Field>
                  <Field id="member-position" label="Puesto">
                    <Input id="member-position" value={memberForm.position} onChange={(event) => setMemberForm({ ...memberForm, position: event.target.value })} />
                  </Field>
                  <Field id="member-birthdate" label="Nacimiento">
                    <Calendar id="member-birthdate" value={memberForm.birthdate} onChange={(value) => setMemberForm({ ...memberForm, birthdate: value })} />
                  </Field>
                  <Field id="member-phone" label="Telefono">
                    <Input id="member-phone" value={memberForm.phone} onChange={(event) => setMemberForm({ ...memberForm, phone: event.target.value })} />
                  </Field>
                  <Field id="member-project" label="Proyecto">
                    <Select id="member-project" value={memberForm.projectId} onValueChange={(value) => setMemberForm({ ...memberForm, projectId: value })}>
                      <SelectItem value="">Sin proyecto</SelectItem>
                      {projects.map((project) => <SelectItem key={project.id} value={project.id}>{project.title}</SelectItem>)}
                    </Select>
                  </Field>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button type="button" onClick={handleSaveMember}>{editingMemberId ? "Actualizar miembro" : "Crear miembro"}</Button>
                  {editingMemberId ? <Button type="button" variant="outline" onClick={() => { setEditingMemberId(""); setMemberForm(emptyMemberForm); setMemberError("") }}>Cancelar</Button> : null}
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-4 lg:grid-cols-2">
              {teamMembers.map((member) => (
                <Card key={member.userId}>
                  <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-1">
                      <p className="font-semibold">{member.name} <span className="text-xs text-muted-foreground">({member.userId})</span></p>
                      <p className="text-sm text-muted-foreground">{member.role} - {member.position}</p>
                      <p className="text-sm text-muted-foreground">{member.email} - {member.phone}</p>
                      <p className="text-sm text-muted-foreground">Proyecto: {getProjectTitle(member.projectId)}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button type="button" variant="outline" onClick={() => handleToggleMember(member.userId)}>{member.isActive ? "Activo" : "Inactivo"}</Button>
                      <Button type="button" variant="ghost" onClick={() => handleEditMember(member)}>Editar</Button>
                      <Button type="button" variant="destructive" onClick={() => handleDeleteMember(member.userId)}>Eliminar</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="tasks" className="space-y-5">
            <Card>
              <CardHeader>
                <CardTitle>CRUD de tareas</CardTitle>
                <CardDescription>Campos: description, projectId, status, priority, userId, dateline.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                {taskError ? <Alert title="Validacion" description={taskError} variant="destructive" /> : null}
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  <Field id="task-description" label="Descripcion">
                    <Input id="task-description" value={taskForm.description} onChange={(event) => setTaskForm({ ...taskForm, description: event.target.value })} />
                  </Field>
                  <Field id="task-project" label="Proyecto">
                    <Select id="task-project" value={taskForm.projectId} onValueChange={(value) => setTaskForm({ ...taskForm, projectId: value })}>
                      <SelectItem value="">Selecciona un proyecto</SelectItem>
                      {projects.map((project) => <SelectItem key={project.id} value={project.id}>{project.title}</SelectItem>)}
                    </Select>
                  </Field>
                  <Field id="task-user" label="Responsable">
                    <Select id="task-user" value={taskForm.userId} onValueChange={(value) => setTaskForm({ ...taskForm, userId: value })}>
                      <SelectItem value="">Selecciona responsable</SelectItem>
                      {teamMembers.map((member) => <SelectItem key={member.userId} value={member.userId}>{member.name}</SelectItem>)}
                    </Select>
                  </Field>
                  <Field id="task-status" label="Estado">
                    <Select id="task-status" value={taskForm.status} onValueChange={(value) => setTaskForm({ ...taskForm, status: value as Task["status"] })}>
                      <SelectItem value="Pendiente">Pendiente</SelectItem>
                      <SelectItem value="En progreso">En progreso</SelectItem>
                      <SelectItem value="En revision">En revision</SelectItem>
                      <SelectItem value="Completado">Completado</SelectItem>
                    </Select>
                  </Field>
                  <Field id="task-priority" label="Prioridad">
                    <Select id="task-priority" value={taskForm.priority} onValueChange={(value) => setTaskForm({ ...taskForm, priority: value as Task["priority"] })}>
                      <SelectItem value="Baja">Baja</SelectItem>
                      <SelectItem value="Media">Media</SelectItem>
                      <SelectItem value="Alta">Alta</SelectItem>
                      <SelectItem value="Urgente">Urgente</SelectItem>
                    </Select>
                  </Field>
                  <Field id="task-dateline" label="Fecha limite">
                    <Calendar id="task-dateline" value={taskForm.dateline} onChange={(value) => setTaskForm({ ...taskForm, dateline: value })} />
                  </Field>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button type="button" onClick={handleSaveTask}>{editingTaskId ? "Actualizar tarea" : "Crear tarea"}</Button>
                  {editingTaskId ? <Button type="button" variant="outline" onClick={() => { setEditingTaskId(""); setTaskForm(emptyTaskForm); setTaskError("") }}>Cancelar</Button> : null}
                </div>
              </CardContent>
            </Card>

            <TasksTable tasks={paginatedTasks} projects={projects} teamMembers={teamMembers} onEdit={handleEditTask} onDelete={handleDeleteTask} />
            <Pagination currentPage={taskPage} totalPages={totalTaskPages} onPageChange={setTaskPage} />
          </TabsContent>

          <TabsContent value="settings" className="space-y-5">
            <Card>
              <CardHeader>
                <CardTitle>Formulario de configuracion</CardTitle>
                <CardDescription>Simula preferencias generales del dashboard.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                {settingsError ? <Alert title="Validacion" description={settingsError} variant="destructive" /> : null}
                {settingsMessage ? <Alert title="Listo" description={settingsMessage} variant="success" /> : null}
                <div className="grid gap-4 md:grid-cols-2">
                  <Field id="company-name" label="Organizacion">
                    <Input id="company-name" value={companyName} onChange={(event) => setCompanyName(event.target.value)} />
                  </Field>
                  <Field id="default-view" label="Vista de tareas">
                    <Select id="default-view" value={defaultTaskView} onValueChange={setDefaultTaskView}>
                      <SelectItem value="Lista">Lista</SelectItem>
                      <SelectItem value="Kanban">Kanban</SelectItem>
                      <SelectItem value="Calendario">Calendario</SelectItem>
                    </Select>
                  </Field>
                  <Field id="maintenance-date" label="Fecha de mantenimiento">
                    <Calendar id="maintenance-date" value={maintenanceDate} onChange={setMaintenanceDate} />
                  </Field>
                </div>
                <div className="flex flex-wrap gap-4">
                  <Toggle label="Tema oscuro" checked={themeDark} onCheckedChange={setThemeDark} />
                  <Toggle label="Notificaciones" checked={notifications} onCheckedChange={setNotifications} />
                  <Toggle label="Reportes automaticos" checked={autoReports} onCheckedChange={setAutoReports} />
                </div>
                <Button type="button" onClick={handleSaveSettings} disabled={saving}>
                  {saving ? <span className="flex items-center gap-2"><Spinner /> Guardando</span> : "Guardar configuracion"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Detalles del proyecto</DialogTitle>
            <DialogDescription>Informacion completa del proyecto seleccionado.</DialogDescription>
          </DialogHeader>
          {selectedProject ? (
            <div className="px-5 py-3 text-sm">
              <Detail label="Proyecto" value={selectedProject.title} />
              <Detail label="Estado" value={selectedProject.status} />
              <Detail label="Categoria" value={selectedProject.category} />
              <Detail label="Prioridad" value={selectedProject.priority} />
              <Detail label="Miembros" value={selectedProject.members} />
              <Detail label="Fecha entrega" value={selectedProject.dueDate} />
              <Detail label="Progreso" value={`${selectedProject.progress}%`} />
              <Detail label="Descripcion" value={selectedProject.description} />
            </div>
          ) : null}
          <DialogFooter>
            <Button type="button" onClick={() => setDetailsOpen(false)}>Cerrar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  )
}

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  )
}

function Toggle({ label, checked, onCheckedChange }: { label: string; checked: boolean; onCheckedChange: (checked: boolean) => void }) {
  return (
    <label className="flex items-center gap-3 text-sm">
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
      {label}
    </label>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-2 border-b border-border/70 py-2.5 last:border-b-0 sm:grid-cols-[140px_1fr]">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="font-medium leading-relaxed text-foreground">{value}</p>
    </div>
  )
}
