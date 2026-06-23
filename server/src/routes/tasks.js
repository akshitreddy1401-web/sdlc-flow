import { Router } from 'express';
import Task from '../models/Task.js';
import { SDLC_PHASES } from '../constants/phases.js';

const router = Router();

function pushHistory(task, { fromPhase, toPhase, note, changedBy }) {
  task.history.push({
    fromPhase,
    toPhase,
    note: note || '',
    changedBy: changedBy || 'system',
    timestamp: new Date(),
  });
}

router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.assignedTo) filter.assignedTo = req.query.assignedTo;
    if (req.query.phase) filter.phase = req.query.phase;

    const tasks = await Task.find(filter)
      .populate('assignedTo', 'name email role')
      .sort({ updatedAt: -1 });
    res.json(tasks);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id).populate('assignedTo', 'name email role');
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    next(err);
  }
});

router.get('/:id/history', async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id).select('title history');
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json({ taskId: task._id, title: task.title, history: task.history });
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { title, description, phase, priority, assignedTo, changedBy } = req.body;
    const initialPhase = phase && SDLC_PHASES.includes(phase) ? phase : 'backlog';

    const task = new Task({
      title,
      description,
      phase: initialPhase,
      priority,
      assignedTo: assignedTo || null,
    });

    pushHistory(task, {
      fromPhase: null,
      toPhase: initialPhase,
      note: 'Task created',
      changedBy,
    });

    await task.save();
    await task.populate('assignedTo', 'name email role');
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });

    const { title, description, phase, priority, assignedTo, note, changedBy } = req.body;

    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (priority !== undefined) task.priority = priority;
    if (assignedTo !== undefined) task.assignedTo = assignedTo || null;

    if (phase && SDLC_PHASES.includes(phase) && phase !== task.phase) {
      pushHistory(task, {
        fromPhase: task.phase,
        toPhase: phase,
        note: note || `Moved from ${task.phase} to ${phase}`,
        changedBy,
      });
      task.phase = phase;
    }

    await task.save();
    await task.populate('assignedTo', 'name email role');
    res.json(task);
  } catch (err) {
    next(err);
  }
});

router.patch('/:id/move', async (req, res, next) => {
  try {
    const { phase, note, changedBy } = req.body;
    if (!phase || !SDLC_PHASES.includes(phase)) {
      return res.status(400).json({ error: 'Valid phase is required' });
    }

    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    if (task.phase === phase) return res.json(task);

    pushHistory(task, {
      fromPhase: task.phase,
      toPhase: phase,
      note: note || `Moved to ${phase}`,
      changedBy,
    });
    task.phase = phase;

    await task.save();
    await task.populate('assignedTo', 'name email role');
    res.json(task);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (err) {
    next(err);
  }
});

export default router;
