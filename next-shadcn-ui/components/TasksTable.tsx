import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

type Task = {
  id: string
  description: string
  projectId: string
  status: "Pendiente" | "En progreso" | "En revision" | "Completado"
  priority: "Baja" | "Media" | "Alta" | "Urgente"
  userId: string
  dateline: string
}

type Project = {
  id: string
  title: string
}

type TeamMember = {
  userId: string
  name: string
}

interface TasksTableProps {
  tasks: Task[]
  projects: Project[]
  teamMembers: TeamMember[]
  onEdit: (task: Task) => void
  onDelete: (taskId: string) => void
}

function getStatusVariant(status: string) {
  switch (status) {
    case "Completado":
      return "default"
    case "En progreso":
      return "secondary"
    case "En revision":
      return "outline"
    default:
      return "outline"
  }
}

export function TasksTable({ tasks, projects, teamMembers, onEdit, onDelete }: TasksTableProps) {
  const getProjectTitle = (projectId: string) => projects.find((project) => project.id === projectId)?.title || "Sin proyecto"
  const getMemberName = (userId: string) => teamMembers.find((member) => member.userId === userId)?.name || "Sin responsable"

  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card">
      {/* TAREA-04-TAREAS: tabla para leer, editar y eliminar tareas del CRUD. */}
      <Table className="min-w-[900px]">
        <TableHeader>
          <TableRow>
            <TableHead>Descripcion</TableHead>
            <TableHead>Proyecto</TableHead>
            <TableHead>Responsable</TableHead>
            <TableHead>Entrega</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead>Prioridad</TableHead>
            <TableHead>Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="py-8 text-center text-sm text-muted-foreground">No hay tareas registradas.</TableCell>
            </TableRow>
          ) : (
            tasks.map((task) => (
              <TableRow key={task.id}>
                <TableCell className="max-w-[260px] font-medium">{task.description}</TableCell>
                <TableCell>{getProjectTitle(task.projectId)}</TableCell>
                <TableCell>{getMemberName(task.userId)}</TableCell>
                <TableCell>{task.dateline}</TableCell>
                <TableCell><Badge variant={getStatusVariant(task.status)}>{task.status}</Badge></TableCell>
                <TableCell><Badge variant={task.priority === "Urgente" ? "destructive" : "secondary"}>{task.priority}</Badge></TableCell>
                <TableCell>
                  <div className="flex gap-2">
                  <Button variant="ghost" size="sm" onClick={() => onEdit(task)}>Editar</Button>
                  <Button variant="destructive" size="sm" onClick={() => onDelete(task.id)}>Eliminar</Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
