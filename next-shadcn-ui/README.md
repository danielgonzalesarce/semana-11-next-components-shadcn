# next-shadcn-ui

Proyecto de Next.js con shadcn/ui que implementa un dashboard funcional con datos en memoria.

## Objetivo

Implementar componentes de shadcn/ui y desarrollar la logica de negocio de un dashboard para gestionar proyectos, equipo, tareas, configuracion y resumen.

## Tecnologias

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui
- Radix UI
- Lucide React

## Funcionalidades implementadas

### Tema y componentes shadcn/ui

- Cambio de tema visual del proyecto.
- `Spinner` para simular peticiones al backend.
- `Alert` para validaciones de formularios.
- `Calendar` para campos de fecha.
- `Pagination` para paginar tareas.

### Menu Proyectos

- Creacion de proyectos.
- Campo de miembros del equipo.
- Boton para ver detalles.
- Boton para eliminar proyectos.

### Menu Equipo

CRUD de miembros del equipo con campos:

```txt
userId, role, name, email, position, birthdate, phone, projectId, isActive
```

### Menu Tareas

CRUD de tareas con campos:

```txt
description, projectId, status, priority, userId, dateline
```

Tambien incluye paginacion.

### Menu Configuracion

- Formulario de configuracion.
- Simulacion de guardado con `setTimeout`.
- Spinner mientras se guarda.
- Mensaje de exito al finalizar.

### Menu Resumen

- Metricas calculadas desde los datos en memoria.
- Total de proyectos.
- Miembros activos.
- Tareas pendientes.
- Avance promedio.

## Ubicacion de la tarea en el codigo

Para ubicar rapidamente las partes implementadas, buscar en VS Code:

```txt
TAREA-
```

Codigos usados:

- `TAREA-01-TEMA`
- `TAREA-01-ALERT`
- `TAREA-01-CALENDAR`
- `TAREA-01-PAGINATION`
- `TAREA-02-PROYECTOS`
- `TAREA-03-EQUIPO`
- `TAREA-04-TAREAS`
- `TAREA-05-CONFIG`
- `TAREA-06-RESUMEN`

## Estructura principal

```txt
app/dashboard/page.tsx
app/globals.css
components/ProjectForm.tsx
components/TasksTable.tsx
components/ui/
lib/utils.ts
```

## Instalacion

```bash
npm install
```

## Ejecutar en desarrollo

```bash
npm run dev
```

Abrir en el navegador:

```txt
http://localhost:3000/dashboard
```

Si se usa otro puerto:

```txt
http://localhost:PUERTO/dashboard
```

## Compilar

```bash
npm run build
```

## Ejecutar produccion local

```bash
npm run start
```

## Lint

```bash
npm run lint
```

## Nota

El proyecto usa datos en memoria, por lo que al recargar la pagina se reinician los cambios realizados desde la interfaz.
