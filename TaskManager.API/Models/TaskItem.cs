namespace TaskManager.API.Models;

public enum WorkStatus
{
    Pending = 0,
    InProgress = 1,
    Completed = 2
}

public class TaskItem
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public WorkStatus Status { get; set; } = WorkStatus.Pending;
    public DateTime? DueDate { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public bool IsDeleted { get; set; } = false;

    public int ProjectId { get; set; }
    public Project Project { get; set; } = null!;
}
