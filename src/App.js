
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/LoginComponent';
import Dashboard from './components/DashboardComponent';

function App() {
  const isAuthenticated = !!localStorage.getItem('access_token');
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />}
        />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;