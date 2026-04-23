using TaskManager.API.DTOs.Task;
using TaskManager.API.Models;

namespace TaskManager.API.Services;

public interface ITaskService
{
    Task<PagedTasksDto> GetByProjectAsync(int projectId, int page, int pageSize, WorkStatus? status);
    Task<TaskDto?> GetByIdAsync(int id);
    Task<TaskDto> CreateAsync(CreateTaskDto dto);
    Task<TaskDto?> UpdateAsync(int id, UpdateTaskDto dto);
    Task<TaskDto?> UpdateStatusAsync(int id, UpdateTaskStatusDto dto);
    Task<bool> DeleteAsync(int id);
}
