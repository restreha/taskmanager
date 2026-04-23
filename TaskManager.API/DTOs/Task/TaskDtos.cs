using System.ComponentModel.DataAnnotations;
using TaskManager.API.Models;

namespace TaskManager.API.DTOs.Task;

public class TaskDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string Status { get; set; } = string.Empty;
    public int StatusCode { get; set; }
    public DateTime? DueDate { get; set; }
    public DateTime CreatedAt { get; set; }
    public int ProjectId { get; set; }
    public string ProjectName { get; set; } = string.Empty;
}

public class CreateTaskDto
{
    [Required(ErrorMessage = "El título de la tarea es requerido.")]
    [MaxLength(300, ErrorMessage = "El título no puede superar los 300 caracteres.")]
    public string Title { get; set; } = string.Empty;

    [MaxLength(2000, ErrorMessage = "La descripción no puede superar los 2000 caracteres.")]
    public string? Description { get; set; }

    public WorkStatus Status { get; set; } = WorkStatus.Pending;

    public DateTime? DueDate { get; set; }

    [Required(ErrorMessage = "El proyecto es requerido.")]
    public int ProjectId { get; set; }
}

public class UpdateTaskDto
{
    [Required(ErrorMessage = "El título de la tarea es requerido.")]
    [MaxLength(300, ErrorMessage = "El título no puede superar los 300 caracteres.")]
    public string Title { get; set; } = string.Empty;

    [MaxLength(2000, ErrorMessage = "La descripción no puede superar los 2000 caracteres.")]
    public string? Description { get; set; }

    public WorkStatus Status { get; set; }

    public DateTime? DueDate { get; set; }
}

public class UpdateTaskStatusDto
{
    [Required(ErrorMessage = "El estado es requerido.")]
    public WorkStatus Status { get; set; }
}

public class PagedTasksDto
{
    public IEnumerable<TaskDto> Items { get; set; } = new List<TaskDto>();
    public int TotalCount { get; set; }
    public int Page { get; set; }
    public int PageSize { get; set; }
    public int TotalPages { get; set; }
}
