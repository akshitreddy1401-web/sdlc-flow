import { PHASE_COLORS } from '../constants/phases';

export default function TaskCard({ task, onHistory, onEdit, onDelete, onDragStart, onDragEnd }) {
  const assignee = task.assignedTo?.name || 'Unassigned';

  return (
    <div
      className="task-card"
      draggable
      onDragStart={(e) => onDragStart(e, task)}
      onDragEnd={onDragEnd}
    >
      <div className="task-card-title">{task.title}</div>
      {task.description && <div className="task-card-desc">{task.description}</div>}
      <div className="task-card-meta">
        <span className={`priority-badge priority-${task.priority}`}>{task.priority}</span>
        <span className="assignee">{assignee}</span>
      </div>
      <div className="task-card-actions">
        <button className="btn btn-secondary btn-sm" onClick={() => onHistory(task)}>
          History
        </button>
        <button className="btn btn-secondary btn-sm" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="btn btn-danger btn-sm" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
