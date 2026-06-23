import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="hero">
      <h1>
        Track every task through the <span>SDLC</span>
      </h1>
      <p>
        SDLC Flow is a Kanban-style project management utility that visualizes how work moves
        from backlog to production — with full audit history for every phase transition.
      </p>
      <div className="hero-actions">
        <Link to="/board" className="btn btn-primary">
          Open Kanban Board
        </Link>
        <Link to="/dashboard" className="btn btn-secondary">
          View My Tasks
        </Link>
      </div>

      <div className="features">
        <div className="feature-card">
          <div className="feature-icon">📋</div>
          <h3>7 SDLC Phases</h3>
          <p>
            Backlog → Analysis → Design → Development → Testing → Deployment → Done.
            Drag tasks between columns to advance them.
          </p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📜</div>
          <h3>Complete Task History</h3>
          <p>
            Every phase change is recorded with timestamp, actor, and notes — viewable on demand
            for full traceability.
          </p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">👥</div>
          <h3>Team Management</h3>
          <p>
            Create and manage team members, assign tasks, and filter a personal dashboard of
            assigned work.
          </p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🔒</div>
          <h3>Secured API</h3>
          <p>
            Express REST API with CORS restrictions and API-key authentication on all protected
            endpoints.
          </p>
        </div>
      </div>
    </div>
  );
}
