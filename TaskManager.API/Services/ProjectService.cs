using Microsoft.EntityFrameworkCore;
using TaskManager.API.Data;
using TaskManager.API.DTOs.Project;
using TaskManager.API.Models;

namespace TaskManager.API.Services;

public class ProjectService : IProjectService
{
    private readonly AppDbContext _context;
    private readonly ILogger<ProjectService> _logger;

    public ProjectService(AppDbContext context, ILogger<ProjectService> logger)
    {
        _context = context;
        _logger = logger;
    }

    public async Task<IEnumerable<ProjectDto>> GetAllAsync()
    {
        _logger.LogInformation("Fetching all projects");

        return await _context.Projects
            .Include(p => p.Tasks)
            .Select(p => new ProjectDto
            {
                Id = p.Id,
                Name = p.Name,
                Description = p.Description,
                CreatedAt = p.CreatedAt,
                TaskCount = p.Tasks.Count(t => !t.IsDeleted),
                CompletedTaskCount = p.Tasks.Count(t => !t.IsDeleted && t.Status == WorkStatus.Completed)
            })
            .ToListAsync();
    }

    public async Task<ProjectDto?> GetByIdAsync(int id)
    {
        _logger.LogInformation("Fetching project {ProjectId}", id);

        var project = await _context.Projects
            .Include(p => p.Tasks)
            .FirstOrDefaultAsync(p => p.Id == id);

        if (project is null) return null;

        return new ProjectDto
        {
            Id = project.Id,
            Name = project.Name,
            Description = project.Description,
            CreatedAt = project.CreatedAt,
            TaskCount = project.Tasks.Count(t => !t.IsDeleted),
            CompletedTaskCount = project.Tasks.Count(t => !t.IsDeleted && t.Status == WorkStatus.Completed)
        };
    }

    public async Task<ProjectDto> CreateAsync(CreateProjectDto dto)
    {
        _logger.LogInformation("Creating project: {Name}", dto.Name);

        var project = new Project
        {
            Name = dto.Name,
            Description = dto.Description,
            CreatedAt = DateTime.UtcNow
        };

        _context.Projects.Add(project);
        await _context.SaveChangesAsync();

        return new ProjectDto
        {
            Id = project.Id,
            Name = project.Name,
            Description = project.Description,
            CreatedAt = project.CreatedAt,
            TaskCount = 0,
            CompletedTaskCount = 0
        };
    }

    public async Task<ProjectDto?> UpdateAsync(int id, UpdateProjectDto dto)
    {
        _logger.LogInformation("Updating project {ProjectId}", id);

        var project = await _context.Projects.FindAsync(id);
        if (project is null) return null;

        project.Name = dto.Name;
        project.Description = dto.Description;

        await _context.SaveChangesAsync();

        return await GetByIdAsync(id);
    }

    public async Task<bool> DeleteAsync(int id)
    {
        _logger.LogInformation("Soft-deleting project {ProjectId}", id);

        var project = await _context.Projects.FindAsync(id);
        if (project is null) return false;

        project.IsDeleted = true;
        await _context.SaveChangesAsync();
        return true;
    }
}
