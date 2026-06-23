import { Routes, Route, NavLink } from 'react-router-dom';
import Home from './components/Home';
import KanbanBoard from './components/KanbanBoard';
import UserManagement from './components/UserManagement';
import MyDashboard from './components/MyDashboard';

function Layout({ children }) {
  return (
    <>
      <nav className="navbar">
        <NavLink to="/" className="navbar-brand">
          <span>◆</span> SDLC Flow
        </NavLink>
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} end>
            Home
          </NavLink>
          <NavLink to="/board" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Kanban Board
          </NavLink>
          <NavLink to="/users" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Users
          </NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            My Tasks
          </NavLink>
        </div>
      </nav>
      <main className="container page">{children}</main>
    </>
  );
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/board" element={<KanbanBoard />} />
        <Route path="/users" element={<UserManagement />} />
        <Route path="/dashboard" element={<MyDashboard />} />
      </Routes>
    </Layout>
  );
}
