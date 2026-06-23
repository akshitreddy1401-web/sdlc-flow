import 'dotenv/config';
import mongoose from 'mongoose';
import User from './models/User.js';
import Task from './models/Task.js';
import { connectDB } from './config/db.js';

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/sdlc-flow';

async function seed() {
  await connectDB(uri);
  await Promise.all([User.deleteMany({}), Task.deleteMany({})]);

  const users = await User.insertMany([
    { name: 'Alex Rivera', email: 'alex@example.com', role: 'manager' },
    { name: 'Priya Sharma', email: 'priya@example.com', role: 'developer' },
    { name: 'Jordan Lee', email: 'jordan@example.com', role: 'tester' },
    { name: 'Sam Okonkwo', email: 'sam@example.com', role: 'devops' },
  ]);

  const [alex, priya, jordan, sam] = users;

  await Task.insertMany([
    {
      title: 'Define product requirements',
      description: 'Gather stakeholder input and document MVP scope.',
      phase: 'analysis',
      priority: 'high',
      assignedTo: alex._id,
      history: [
        { fromPhase: null, toPhase: 'backlog', note: 'Task created', changedBy: 'Alex Rivera', timestamp: new Date(Date.now() - 86400000 * 5) },
        { fromPhase: 'backlog', toPhase: 'analysis', note: 'Sprint planning approved', changedBy: 'Alex Rivera', timestamp: new Date(Date.now() - 86400000 * 3) },
      ],
    },
    {
      title: 'Design authentication flow',
      description: 'Wireframes and API contract for login/register.',
      phase: 'design',
      priority: 'high',
      assignedTo: priya._id,
      history: [
        { fromPhase: null, toPhase: 'backlog', note: 'Task created', changedBy: 'Alex Rivera', timestamp: new Date(Date.now() - 86400000 * 4) },
        { fromPhase: 'backlog', toPhase: 'analysis', note: 'Requirements signed off', changedBy: 'Priya Sharma', timestamp: new Date(Date.now() - 86400000 * 3) },
        { fromPhase: 'analysis', toPhase: 'design', note: 'Ready for UX review', changedBy: 'Priya Sharma', timestamp: new Date(Date.now() - 86400000 * 2) },
      ],
    },
    {
      title: 'Implement Kanban board API',
      description: 'CRUD endpoints with phase transitions and history tracking.',
      phase: 'development',
      priority: 'critical',
      assignedTo: priya._id,
      history: [
        { fromPhase: null, toPhase: 'backlog', note: 'Task created', changedBy: 'Alex Rivera', timestamp: new Date(Date.now() - 86400000 * 3) },
        { fromPhase: 'backlog', toPhase: 'design', note: 'API schema defined', changedBy: 'Priya Sharma', timestamp: new Date(Date.now() - 86400000 * 2) },
        { fromPhase: 'design', toPhase: 'development', note: 'Development started', changedBy: 'Priya Sharma', timestamp: new Date(Date.now() - 86400000) },
      ],
    },
    {
      title: 'Write integration tests for task moves',
      description: 'Cover phase transitions and history append behavior.',
      phase: 'testing',
      priority: 'medium',
      assignedTo: jordan._id,
      history: [
        { fromPhase: null, toPhase: 'backlog', note: 'Task created', changedBy: 'Alex Rivera', timestamp: new Date(Date.now() - 86400000 * 2) },
        { fromPhase: 'backlog', toPhase: 'development', note: 'Blocked on API — started test plan', changedBy: 'Jordan Lee', timestamp: new Date(Date.now() - 86400000) },
        { fromPhase: 'development', toPhase: 'testing', note: 'API ready for QA', changedBy: 'Jordan Lee', timestamp: new Date() },
      ],
    },
    {
      title: 'Configure CI/CD pipeline',
      description: 'Deploy to staging on merge to main.',
      phase: 'deployment',
      priority: 'high',
      assignedTo: sam._id,
      history: [
        { fromPhase: null, toPhase: 'backlog', note: 'Task created', changedBy: 'Alex Rivera', timestamp: new Date(Date.now() - 86400000) },
        { fromPhase: 'backlog', toPhase: 'development', note: 'Pipeline scaffold', changedBy: 'Sam Okonkwo', timestamp: new Date(Date.now() - 43200000) },
        { fromPhase: 'development', toPhase: 'deployment', note: 'Staging deploy configured', changedBy: 'Sam Okonkwo', timestamp: new Date() },
      ],
    },
    {
      title: 'Launch v1.0 release',
      description: 'Production rollout and monitoring setup.',
      phase: 'done',
      priority: 'critical',
      assignedTo: alex._id,
      history: [
        { fromPhase: null, toPhase: 'backlog', note: 'Task created', changedBy: 'Alex Rivera', timestamp: new Date(Date.now() - 86400000 * 7) },
        { fromPhase: 'backlog', toPhase: 'deployment', note: 'Fast-tracked for demo', changedBy: 'Alex Rivera', timestamp: new Date(Date.now() - 86400000 * 2) },
        { fromPhase: 'deployment', toPhase: 'done', note: 'Released to production', changedBy: 'Sam Okonkwo', timestamp: new Date(Date.now() - 3600000) },
      ],
    },
  ]);

  console.log(`Seeded ${users.length} users and 6 tasks`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
