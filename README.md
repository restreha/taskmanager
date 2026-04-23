# TaskManager — Prueba Técnica Fullstack

Aplicación web de gestión de tareas por proyecto, construida con **ASP.NET Core 9**, **React + Vite**, **Tailwind CSS** y **SQL Server**.

---

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| Backend | ASP.NET Core 9 Web API |
| ORM | Entity Framework Core 9 |
| Base de datos | SQL Server (SSMS 18+) |
| Frontend | React 18 + Vite 5 |
| Estilos | Tailwind CSS 3 |
| HTTP client | Axios |
| Routing | React Router DOM 6 |
| Logging | Serilog |

---

## Requisitos previos

- [.NET 9 SDK](https://dotnet.microsoft.com/download/dotnet/9.0)
- [Node.js 20+](https://nodejs.org/) y npm
- SQL Server (local, Express, o Docker) — se probó con SSMS 18
- Git

Verificar instalaciones:

```bash
dotnet --version   # 9.x.x
node --version     # 20.x.x o superior
```

---

## Configuración de la base de datos

1. Abre `TaskManager.API/appsettings.json` y ajusta el connection string si tu instancia tiene nombre o usuario/contraseña:

```json
"ConnectionStrings": {
  "DefaultConnection": "Server=localhost;Database=TaskManagerDB;Trusted_Connection=True;TrustServerCertificate=True;"
}
```

> Si usas autenticación SQL en lugar de Windows Auth, cambia a:
> `Server=localhost;Database=TaskManagerDB;User Id=sa;Password=TuPassword;TrustServerCertificate=True;`

---

## Levantar el backend

```bash
# Desde la raíz del repositorio
cd TaskManager.API

# Restaurar dependencias
dotnet restore

# Correr la API (puerto 5000)
# Las migraciones y el seed se aplican automáticamente al iniciar
dotnet run
```

> Al iniciar, `Program.cs` llama a `db.Database.Migrate()` y `Seeder.Seed(db)` automáticamente. Si la base de datos no existe la crea; si ya existe y las migraciones están aplicadas, no hace nada. No se requiere ejecutar `dotnet ef` manualmente.

La API queda disponible en: `http://localhost:5000`

---

## Levantar el frontend

En otra terminal:

```bash
# Desde la raíz del repositorio
cd taskmanager-frontend

# Instalar dependencias
npm install

# Correr en modo desarrollo (puerto 5173)
npm run dev
```

Abrir en el navegador: `http://localhost:5173`

> El proxy de Vite redirige `/api/*` al backend en `localhost:5000` automáticamente.

---

## Endpoints de la API

### Proyectos

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/projects` | Listar todos los proyectos |
| GET | `/api/projects/{id}` | Obtener proyecto por ID |
| POST | `/api/projects` | Crear proyecto |
| PUT | `/api/projects/{id}` | Actualizar proyecto |
| DELETE | `/api/projects/{id}` | Eliminar proyecto (soft delete) |

### Tareas

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/tasks/project/{projectId}` | Listar tareas de un proyecto (con filtro y paginación) |
| GET | `/api/tasks/{id}` | Obtener tarea por ID |
| POST | `/api/tasks` | Crear tarea |
| PUT | `/api/tasks/{id}` | Actualizar tarea |
| PATCH | `/api/tasks/{id}/status` | Cambiar solo el estado |
| DELETE | `/api/tasks/{id}` | Eliminar tarea (soft delete) |

**Query params disponibles en `GET /api/tasks/project/{id}`:**

```
?page=1&pageSize=9&status=0   (0=Pendiente, 1=EnProgreso, 2=Completada)
```

---

## Decisiones técnicas

### Arquitectura backend — N-Capas

El backend sigue una arquitectura en capas con separación explícita de responsabilidades:

- **Controllers**: reciben la request HTTP, validan el ModelState, delegan al servicio y devuelven la respuesta HTTP correcta (200, 201, 204, 400, 404).
- **Services** (`IProjectService`, `ITaskService`): contienen toda la lógica de negocio. Inyectados por interfaz para permitir testing y desacoplamiento.
- **AppDbContext**: única puerta de entrada a la base de datos mediante EF Core.
- **DTOs**: los modelos de dominio (`Project`, `TaskItem`) nunca se exponen directamente. Se usan DTOs de entrada (`CreateXDto`, `UpdateXDto`) y de salida (`XDto`), lo que da control total sobre el contrato de la API.

### Soft Delete

En lugar de eliminar registros físicamente, se usa un campo `IsDeleted` (bool) en `Project` y `TaskItem`. EF Core aplica un **Global Query Filter** en `OnModelCreating` que excluye automáticamente los registros eliminados de todas las consultas, sin necesidad de añadir `.Where(x => !x.IsDeleted)` manualmente en cada servicio.

```csharp
entity.HasQueryFilter(p => !p.IsDeleted);
```

Esto preserva la integridad referencial y permite auditoría futura.

### Paginación

El endpoint de tareas soporta paginación del lado del servidor (`page`, `pageSize`) y filtrado por estado. La respuesta devuelve `PagedTasksDto` con `totalCount`, `totalPages` y los ítems de la página actual, permitiendo al frontend implementar controles de navegación sin cargar todos los registros.

### PATCH para cambio de estado

Se expuso un endpoint `PATCH /api/tasks/{id}/status` independiente del `PUT` completo. Esto permite al frontend cambiar el estado de una tarea con una sola llamada ligera, sin necesidad de enviar todos los campos. Es la forma semánticamente correcta según REST: `PUT` reemplaza el recurso completo, `PATCH` modifica parcialmente.

### Serilog

Se configuró Serilog con dos sinks: consola (para desarrollo) y archivo rotatorio diario (`logs/taskmanager-YYYY-MM-DD.log`). El nivel mínimo de EF Core se eleva a `Warning` en producción para evitar ruido de las queries SQL, pero en `Development` baja a `Information` para visibilidad completa.

### Frontend — Custom Hooks

La lógica de estado y llamadas HTTP se encapsuló en custom hooks (`useProjects`, `useTasks`) separados de los componentes de UI. Los componentes de página solo consumen el hook y renderizan; no saben nada de Axios ni de la URL de la API. Esto facilita el testing y el reemplazo de la capa de datos.

---

## Estructura del proyecto

```
TaskManager/
├── TaskManager.sln
├── TaskManager.API/
│   ├── Controllers/          # ProjectsController, TasksController
│   ├── Services/             # Interfaces + implementaciones
│   ├── Models/               # Project, TaskItem (modelos EF)
│   ├── DTOs/                 # Contratos de entrada/salida de la API
│   ├── Data/                 # AppDbContext + Seeder
│   ├── Middleware/           # GlobalExceptionMiddleware
│   ├── Migrations/           # Generadas por EF Core
│   └── Program.cs
└── taskmanager-frontend/
    └── src/
        ├── components/       # ProjectCard, TaskCard, formularios, UI atoms
        ├── hooks/            # useProjects, useTasks
        ├── pages/            # ProjectsPage, ProjectDetailPage
        └── services/         # api.js (Axios + interceptors)
```
