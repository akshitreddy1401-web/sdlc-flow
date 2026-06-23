import { useState, useEffect } from 'react';
import { SDLC_PHASES, PHASE_LABELS } from '../constants/phases';

const empty = {
  title: '',
  description: '',
  phase: 'backlog',
  priority: 'medium',
  assignedTo: '',
  changedBy: '',
};

export default function TaskForm({ users, initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(empty);

  useEffect(() => {
    if (initial) {
      setForm({
        title: initial.title || '',
        description: initial.description || '',
        phase: initial.phase || 'backlog',
        priority: initial.priority || 'medium',
        assignedTo: initial.assignedTo?._id || initial.assignedTo || '',
        changedBy: '',
      });
    } else {
      setForm(empty);
    }
  }, [initial]);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({
      ...form,
      assignedTo: form.assignedTo || null,
    });
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="title">Title</label>
        <input id="title" name="title" value={form.title} onChange={handleChange} required />
      </div>
      <div>
        <label htmlFor="description">Description</label>
        <textarea id="description" name="description" value={form.description} onChange={handleChange} />
      </div>
      <div className="form-row">
        <div>
          <label htmlFor="phase">Phase</label>
          <select id="phase" name="phase" value={form.phase} onChange={handleChange}>
            {SDLC_PHASES.map((p) => (
              <option key={p} value={p}>{PHASE_LABELS[p]}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="priority">Priority</label>
          <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
        </div>
      </div>
      <div className="form-row">
        <div>
          <label htmlFor="assignedTo">Assign To</label>
          <select id="assignedTo" name="assignedTo" value={form.assignedTo} onChange={handleChange}>
            <option value="">Unassigned</option>
            {users.map((u) => (
              <option key={u._id} value={u._id}>{u.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="changedBy">Changed By</label>
          <input id="changedBy" name="changedBy" value={form.changedBy} onChange={handleChange} placeholder="Your name" />
        </div>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
        {onCancel && <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>}
        <button type="submit" className="btn btn-primary">{initial ? 'Update Task' : 'Create Task'}</button>
      </div>
    </form>
  );
}
