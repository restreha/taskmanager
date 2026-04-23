using TaskManager.API.Models;

namespace TaskManager.API.Data;

public static class Seeder
{
    public static void Seed(AppDbContext context)
    {
        if (context.Projects.Any()) return;

        var projects = new List<Project>
        {
            new Project
            {
                Name = "Portal Web Institucional",
                Description = "Rediseño y migración del portal web principal de la institución a tecnologías modernas.",
                CreatedAt = DateTime.UtcNow.AddDays(-30),
                Tasks = new List<TaskItem>
                {
                    new TaskItem { Title = "Levantamiento de requisitos", Description = "Reuniones con stakeholders para definir alcance y funcionalidades.", Status = WorkStatus.Completed, DueDate = DateTime.UtcNow.AddDays(-20), CreatedAt = DateTime.UtcNow.AddDays(-29) },
                    new TaskItem { Title = "Diseño de arquitectura", Description = "Definir stack tecnológico, patrones y estructura del proyecto.", Status = WorkStatus.Completed, DueDate = DateTime.UtcNow.AddDays(-15), CreatedAt = DateTime.UtcNow.AddDays(-28) },
                    new TaskItem { Title = "Desarrollo módulo de noticias", Description = "CRUD de noticias con editor enriquecido y gestión de imágenes.", Status = WorkStatus.InProgress, DueDate = DateTime.UtcNow.AddDays(5), CreatedAt = DateTime.UtcNow.AddDays(-20) },
                    new TaskItem { Title = "Integración con SSO institucional", Description = "Conectar el sistema de autenticación con el Active Directory.", Status = WorkStatus.Pending, DueDate = DateTime.UtcNow.AddDays(15), CreatedAt = DateTime.UtcNow.AddDays(-10) },
                    new TaskItem { Title = "Pruebas de carga y rendimiento", Description = "Validar que el sistema soporte el tráfico esperado en horas pico.", Status = WorkStatus.Pending, DueDate = DateTime.UtcNow.AddDays(25), CreatedAt = DateTime.UtcNow.AddDays(-5) },
                }
            },
            new Project
            {
                Name = "App Móvil de Bienestar",
                Description = "Aplicación móvil para que los estudiantes accedan a los servicios de bienestar universitario.",
                CreatedAt = DateTime.UtcNow.AddDays(-20),
                Tasks = new List<TaskItem>
                {
                    new TaskItem { Title = "Diseño UI/UX en Figma", Description = "Prototipos de alta fidelidad para todas las pantallas principales.", Status = WorkStatus.Completed, DueDate = DateTime.UtcNow.AddDays(-10), CreatedAt = DateTime.UtcNow.AddDays(-19) },
                    new TaskItem { Title = "Configurar proyecto React Native", Description = "Inicializar repo, configurar ESLint, Prettier y navegación.", Status = WorkStatus.Completed, DueDate = DateTime.UtcNow.AddDays(-8), CreatedAt = DateTime.UtcNow.AddDays(-18) },
                    new TaskItem { Title = "Módulo de agendamiento de citas", Description = "Permitir agendar citas médicas, psicológicas y deportivas desde la app.", Status = WorkStatus.InProgress, DueDate = DateTime.UtcNow.AddDays(10), CreatedAt = DateTime.UtcNow.AddDays(-12) },
                    new TaskItem { Title = "Notificaciones push", Description = "Implementar recordatorios de citas y mensajes institucionales.", Status = WorkStatus.Pending, DueDate = DateTime.UtcNow.AddDays(20), CreatedAt = DateTime.UtcNow.AddDays(-7) },
                }
            },
            new Project
            {
                Name = "Sistema de Gestión Académica",
                Description = "Modernización del sistema de notas, matrículas y gestión curricular.",
                CreatedAt = DateTime.UtcNow.AddDays(-10),
                Tasks = new List<TaskItem>
                {
                    new TaskItem { Title = "Migración de base de datos legada", Description = "Extraer, transformar y cargar datos del sistema anterior a SQL Server.", Status = WorkStatus.InProgress, DueDate = DateTime.UtcNow.AddDays(7), CreatedAt = DateTime.UtcNow.AddDays(-9) },
                    new TaskItem { Title = "API de consulta de notas", Description = "Endpoint RESTful para que los estudiantes consulten su historial académico.", Status = WorkStatus.Pending, DueDate = DateTime.UtcNow.AddDays(14), CreatedAt = DateTime.UtcNow.AddDays(-8) },
                    new TaskItem { Title = "Reportes para decanatura", Description = "Generación de reportes PDF con métricas de rendimiento académico por programa.", Status = WorkStatus.Pending, DueDate = DateTime.UtcNow.AddDays(30), CreatedAt = DateTime.UtcNow.AddDays(-6) },
                }
            }
        };

        context.Projects.AddRange(projects);
        context.SaveChanges();
    }
}
