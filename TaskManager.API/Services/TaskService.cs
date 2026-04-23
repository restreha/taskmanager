using Microsoft.EntityFrameworkCore;
using TaskManager.API.Data;
using TaskManager.API.DTOs.Task;
using TaskManager.API.Models;

namespace TaskManager.API.Services;

public class TaskService : ITaskService
{
    private readonly AppDbContext _context;
    private readonly ILogger<TaskService> _logger;

    private static readonly Dictionary<WorkStatus, string> StatusLabels = new()
    {
        { WorkStatus.Pending, "Pendiente" },
        { WorkStatus.InProgress, "En Progreso" },
        { WorkStatus.Completed, "Completada" }
    };

    public TaskService(AppDbContext context, ILogger<TaskService> logger)
    {
        _context = context;
        _logger = logger;
    }

    public async Task<PagedTasksDto> GetByProjectAsync(int projectId, int page, int pageSize, WorkStatus? status)
    {
        _logger.LogInformation("Fetching tasks for project {ProjectId}, page {Page}, status {Status}", projectId, page, status);

        var query = _context.Tasks
            .Include(t => t.Project)
            .Where(t => t.ProjectId == projectId);

        if (status.HasValue)
            query = query.Where(t => t.Status == status.Value);

        var totalCount = await query.CountAsync();

        var entities = await query
            .OrderByDescending(t => t.CreatedAt)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        var items = entities.Select(MapToDto).ToList();

        return new PagedTasksDto
        {
            Items = items,
            TotalCount = totalCount,
            Page = page,
            PageSize = pageSize,
            TotalPages = (int)Math.Ceiling(totalCount / (double)pageSize)
        };
    }

    public async Task<TaskDto?> GetByIdAsync(int id)
    {
        var task = await _context.Tasks
            .Include(t => t.Project)
            .FirstOrDefaultAsync(t => t.Id == id);

        return task is null ? null : MapToDto(task);
    }

    public async Task<TaskDto> CreateAsync(CreateTaskDto dto)
    {
        _logger.LogInformation("Creating task: {Title} for project {ProjectId}", dto.Title, dto.ProjectId);

        var task = new TaskItem
        {
            Title = dto.Title,
            Description = dto.Description,
            Status = dto.Status,
            DueDate = dto.DueDate,
            ProjectId = dto.ProjectId,
            CreatedAt = DateTime.UtcNow
        };

        _context.Tasks.Add(task);
        await _context.SaveChangesAsync();

        await _context.Entry(task).Reference(t => t.Project).LoadAsync();

        return MapToDto(task);
    }

    public async Task<TaskDto?> UpdateAsync(int id, UpdateTaskDto dto)
    {
        _logger.LogInformation("Updating task {TaskId}", id);

        var task = await _context.Tasks
            .Include(t => t.Project)
            .FirstOrDefaultAsync(t => t.Id == id);

        if (task is null) return null;

        task.Title = dto.Title;
        task.Description = dto.Description;
        task.Status = dto.Status;
        task.DueDate = dto.DueDate;

        await _context.SaveChangesAsync();
        return MapToDto(task);
    }

    public async Task<TaskDto?> UpdateStatusAsync(int id, UpdateTaskStatusDto dto)
    {
        _logger.LogInformation("Updating status of task {TaskId} to {Status}", id, dto.Status);

        var task = await _context.Tasks
            .Include(t => t.Project)
            .FirstOrDefaultAsync(t => t.Id == id);

        if (task is null) return null;

        task.Status = dto.Status;
        await _context.SaveChangesAsync();
        return MapToDto(task);
    }

    public async Task<bool> DeleteAsync(int id)
    {
        _logger.LogInformation("Soft-deleting task {TaskId}", id);

        var task = await _context.Tasks.FindAsync(id);
        if (task is null) return false;

        task.IsDeleted = true;
        await _context.SaveChangesAsync();
        return true;
    }

    private static TaskDto MapToDto(TaskItem t) => new()
    {
        Id = t.Id,
        Title = t.Title,
        Description = t.Description,
        Status = StatusLabels.GetValueOrDefault(t.Status, t.Status.ToString()),
        StatusCode = (int)t.Status,
        DueDate = t.DueDate,
        CreatedAt = t.CreatedAt,
        ProjectId = t.ProjectId,
        ProjectName = t.Project?.Name ?? string.Empty
    };
}
