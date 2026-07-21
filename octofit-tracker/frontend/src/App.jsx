import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { API_BASE_URL } from './lib/api';
import Users from './components/Users';
import Teams from './components/Teams';
import Activities from './components/Activities';
import Leaderboard from './components/Leaderboard';
import Workouts from './components/Workouts';
import logo from '../../../docs/octofitapp-small.png';

const navItems = [
  { to: '/users', label: 'Users' },
  { to: '/teams', label: 'Teams' },
  { to: '/activities', label: 'Activities' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/workouts', label: 'Workouts' },
];

function App() {
  return (
    <div className="container py-4 py-md-5">
      <header className="mb-4">
        <div className="d-flex align-items-center gap-3 mb-3">
          <img src={logo} width="56" height="56" alt="Octofit logo" />
          <div>
            <h1 className="h3 mb-1">Octofit Tracker</h1>
            <p className="text-body-secondary mb-0">React 19 presentation tier</p>
          </div>
        </div>

        <div className="alert alert-info mb-3" role="status">
          API base URL: <strong>{API_BASE_URL}</strong>
        </div>

        <nav className="nav nav-pills flex-wrap gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : 'bg-light text-dark'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/users" replace />} />
          <Route path="/users" element={<Users />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/workouts" element={<Workouts />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
