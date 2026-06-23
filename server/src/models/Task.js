import mongoose from 'mongoose';
import { SDLC_PHASES } from '../constants/phases.js';

const historySchema = new mongoose.Schema(
  {
    fromPhase: { type: String, enum: SDLC_PHASES, default: null },
    toPhase: { type: String, enum: SDLC_PHASES, required: true },
    note: { type: String, default: '' },
    changedBy: { type: String, default: 'system' },
    timestamp: { type: Date, default: Date.now },
  },
  { _id: true }
);

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    phase: { type: String, enum: SDLC_PHASES, default: 'backlog' },
    priority: { type: String, enum: ['low', 'medium', 'high', 'critical'], default: 'medium' },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    history: { type: [historySchema], default: [] },
  },
  { timestamps: true }
);

taskSchema.index({ phase: 1 });
taskSchema.index({ assignedTo: 1 });

export default mongoose.model('Task', taskSchema);
