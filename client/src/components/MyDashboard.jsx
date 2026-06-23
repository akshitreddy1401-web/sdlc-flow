import { useState, useEffect, useCallback } from 'react';
import { api } from '../api';
import { PHASE_LABELS, PHASE_COLORS } from '../constants/phases';
import TaskHistory from './TaskHistory';

export default function MyDashboard() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState('');
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [historyTask, setHistoryTask] = useState(null);

  const loadUsers = useCallback(async () => {
    try {
      const u = await api.getUsers();
      setUsers(u);
      if (u.length && !selectedUser) setSelectedUser(u[0]._id);
    } catch (err) {
      setError(err.message);
    }
  }, [selectedUser]);

  const loadTasks = useCallback(async () => {
    if (!selectedUser) return;
    try {
      setError('');
      setTasks(await api.getTasks({ assignedTo: selectedUser }));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [selectedUser]);

  useEffect(() => { loadUsers(); }, [loadUsers]);
  useEffect(() => { loadTasks(); }, [loadTasks]);

  const user = users.find((u) => u._id === selectedUser);
  const activeTasks = tasks.filter((t) => t.phase !== 'done');
  const doneTasks = tasks.filter((t) => t.phase === 'done');

  if (loading && !users.length) return <div className="loading">Loading dashboard…</div>;

  return (
    <>
      <div className="page-header">
        <h1>My Tasks Dashboard</h1>
        <p>View all tasks assigned to a team member, grouped by status.</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="user-select-bar">
        <label htmlFor="userSelect">Viewing tasks for:</label>
        <select
          id="userSelect"
          value={selectedUser}
          onChange={(e) => { setLoading(true); setSelectedUser(e.target.value); }}
        >
          {users.map((u) => (
            <option key={u._id} value={u._id}>{u.name} ({u.role})</option>
          ))}
        </select>
      </div>

      {user && (
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-value">{tasks.length}</div>
            <div className="stat-label">Total Assigned</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{activeTasks.length}</div>
            <div className="stat-label">In Progress</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{doneTasks.length}</div>
            <div className="stat-label">Completed</div>
          </div>
        </div>
      )}

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div className="card-title">Active Tasks ({activeTasks.length})</div>
        {activeTasks.length ? (
          <div className="dashboard-tasks">
            {activeTasks.map((task) => (
              <div key={task._id} className="dashboard-task">
                <div className="dashboard-task-info">
                  <h4>{task.title}</h4>
                  <p>{task.description || 'No description'}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span
                    className="phase-pill"
                    style={{ background: `${PHASE_COLORS[task.phase]}22`, color: PHASE_COLORS[task.phase] }}
                  >
                    {PHASE_LABELS[task.phase]}
                  </span>
                  <span className={`priority-badge priority-${task.priority}`}>{task.priority}</span>
                  <button className="btn btn-secondary btn-sm" onClick={() => setHistoryTask(task)}>
                    History
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-state">No active tasks assigned</p>
        )}
      </div>

      {doneTasks.length > 0 && (
        <div className="card">
          <div className="card-title">Completed ({doneTasks.length})</div>
          <div className="dashboard-tasks">
            {doneTasks.map((task) => (
              <div key={task._id} className="dashboard-task">
                <div className="dashboard-task-info">
                  <h4>{task.title}</h4>
                  <p>{task.description || 'No description'}</p>
                </div>
                <button className="btn btn-secondary btn-sm" onClick={() => setHistoryTask(task)}>
                  History
                </button>
              </div>
            ))}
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
