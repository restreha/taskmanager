using Microsoft.AspNetCore.Mvc;
using TaskManager.API.DTOs.Task;
using TaskManager.API.Models;
using TaskManager.API.Services;

namespace TaskManager.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public class TasksController : ControllerBase
{
    private readonly ITaskService _taskService;
    private readonly IProjectService _projectService;
    private readonly ILogger<TasksController> _logger;

    public TasksController(ITaskService taskService, IProjectService projectService, ILogger<TasksController> logger)
    {
        _taskService = taskService;
        _projectService = projectService;
        _logger = logger;
    }

    /// <summary>Returns paginated tasks for a project, with optional status filter.</summary>
    [HttpGet("project/{projectId:int}")]
    [ProducesResponseType(typeof(PagedTasksDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> GetByProject(
        int projectId,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 10,
        [FromQuery] WorkStatus? status = null)
    {
        var project = await _projectService.GetByIdAsync(projectId);
        if (project is null)
            return NotFound(new { message = $"Proyecto con ID {projectId} no encontrado." });

        if (page < 1) page = 1;
        if (pageSize < 1 || pageSize > 50) pageSize = 10;

        var result = await _taskService.GetByProjectAsync(projectId, page, pageSize, status);
        return Ok(result);
    }

    /// <summary>Returns a single task by ID.</summary>
    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(TaskDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> GetById(int id)
    {
        var task = await _taskService.GetByIdAsync(id);
        if (task is null)
            return NotFound(new { message = $"Tarea con ID {id} no encontrada." });

        return Ok(task);
    }

    /// <summary>Creates a new task inside a project.</summary>
    [HttpPost]
    [ProducesResponseType(typeof(TaskDto), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Create([FromBody] CreateTaskDto dto)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var project = await _projectService.GetByIdAsync(dto.ProjectId);
        if (project is null)
            return NotFound(new { message = $"Proyecto con ID {dto.ProjectId} no encontrado." });

        var created = await _taskService.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    /// <summary>Updates all fields of a task.</summary>
    [HttpPut("{id:int}")]
    [ProducesResponseType(typeof(TaskDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> Update(int id, [FromBody] UpdateTaskDto dto)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var updated = await _taskService.UpdateAsync(id, dto);
        if (updated is null)
            return NotFound(new { message = $"Tarea con ID {id} no encontrada." });

        return Ok(updated);
    }

    /// <summary>Updates only the status of a task (quick action).</summary>
    [HttpPatch("{id:int}/status")]
    [ProducesResponseType(typeof(TaskDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> UpdateStatus(int id, [FromBody] UpdateTaskStatusDto dto)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var updated = await _taskService.UpdateStatusAsync(id, dto);
        if (updated is null)
            return NotFound(new { message = $"Tarea con ID {id} no encontrada." });

        return Ok(updated);
    }

    /// <summary>Soft-deletes a task.</summary>
    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _taskService.DeleteAsync(id);
        if (!deleted)
            return NotFound(new { message = $"Tarea con ID {id} no encontrada." });

        return NoContent();
    }
}
