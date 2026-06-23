import { useState, useEffect, useCallback } from 'react';
import { api } from '../api';
import { SDLC_PHASES, PHASE_LABELS, PHASE_COLORS } from '../constants/phases';
import TaskCard from './TaskCard';
import TaskForm from './TaskForm';
import TaskHistory from './TaskHistory';

export default function KanbanBoard() {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dragTask, setDragTask] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [historyTask, setHistoryTask] = useState(null);

  const load = useCallback(async () => {
    try {
      setError('');
      const [t, u] = await Promise.all([api.getTasks(), api.getUsers()]);
      setTasks(t);
      setUsers(u);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function handleCreate(data) {
    await api.createTask(data);
    setShowForm(false);
    load();
  }

  async function handleUpdate(data) {
    await api.updateTask(editTask._id, data);
    setEditTask(null);
    load();
  }

  async function handleDelete(id) {
    if (!confirm('Delete this task?')) return;
    await api.deleteTask(id);
    load();
  }

  async function handleDrop(phase) {
    if (!dragTask || dragTask.phase === phase) return;
    try {
      await api.moveTask(dragTask._id, {
        phase,
        changedBy: 'Kanban drag',
        note: `Dragged to ${PHASE_LABELS[phase]}`,
      });
      load();
    } catch (err) {
      setError(err.message);
    }
    setDragTask(null);
  }

  function tasksByPhase(phase) {
    return tasks.filter((t) => t.phase === phase);
  }

  if (loading) return <div className="loading">Loading board…</div>;

  return (
    <>
      <div className="page-header">
        <h1>Kanban Board</h1>
        <p>Drag tasks across SDLC phases. Click History on any card to see the full audit trail.</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-value">{tasks.length}</div>
          <div className="stat-label">Total Tasks</div>
        </div>
        {SDLC_PHASES.slice(0, 4).map((p) => (
          <div className="stat-card" key={p}>
            <div className="stat-value">{tasksByPhase(p).length}</div>
            <div className="stat-label">{PHASE_LABELS[p]}</div>
          </div>
        ))}
      </div>

      <div className="kanban-toolbar">
        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          {users.length} team members · Agile Kanban workflow
        </span>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          + New Task
        </button>
      </div>

      <div className="kanban-board">
        {SDLC_PHASES.map((phase) => (
          <div
            key={phase}
            className="kanban-column"
            onDragOver={(e) => { e.preventDefault(); e.currentTarget.classList.add('drag-over'); }}
            onDragLeave={(e) => e.currentTarget.classList.remove('drag-over')}
            onDrop={(e) => { e.preventDefault(); e.currentTarget.classList.remove('drag-over'); handleDrop(phase); }}
          >
            <div className="kanban-column-header">
              <div className="kanban-column-title">
                <span className="phase-dot" style={{ background: PHASE_COLORS[phase] }} />
                {PHASE_LABELS[phase]}
              </div>
              <span className="kanban-count">{tasksByPhase(phase).length}</span>
            </div>
            <div className="kanban-cards">
              {tasksByPhase(phase).map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onHistory={setHistoryTask}
                  onEdit={setEditTask}
                  onDelete={handleDelete}
                  onDragStart={(_e, t) => setDragTask(t)}
                  onDragEnd={() => setDragTask(null)}
                />
              ))}
              {!tasksByPhase(phase).length && (
                <div className="empty-state" style={{ padding: '1rem', fontSize: '0.8rem' }}>
                  Drop tasks here
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Create Task</h2>
              <button className="modal-close" onClick={() => setShowForm(false)}>×</button>
            </div>
            <div className="modal-body">
              <TaskForm users={users} onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
            </div>
          </div>
        </div>
      )}

      {editTask && (
        <div className="modal-overlay" onClick={() => setEditTask(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Edit Task</h2>
              <button className="modal-close" onClick={() => setEditTask(null)}>×</button>
            </div>
            <div className="modal-body">
              <TaskForm users={users} initial={editTask} onSubmit={handleUpdate} onCancel={() => setEditTask(null)} />
            </div>
          </div>
        </div>
      )}

      {historyTask && (
        <div className="modal-overlay" onClick={() => setHistoryTask(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>History — {historyTask.title}</h2>
              <button className="modal-close" onClick={() => setHistoryTask(null)}>×</button>
            </div>
            <div className="modal-body">
              <TaskHistory history={historyTask.history} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
