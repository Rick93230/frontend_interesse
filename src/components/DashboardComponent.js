import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PeopleList from './PeopleListComponent';
import UploadPeople from './UploadPeopleComponent';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [selectedView, setSelectedView] = useState('list');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    const name = localStorage.getItem('user_name');
    const email = localStorage.getItem('user_email');
    const roles = localStorage.getItem('user_roles');

    if (token && name && email && roles) {
      setUser({
        name,
        email,
        roles: JSON.parse(roles),
      });
    } else {
      navigate('/');
    }
  }, [navigate]);

  if (!user) {
    return <div>Cargando...</div>;
  }

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_name');
    localStorage.removeItem('user_email');
    localStorage.removeItem('user_roles');
    navigate('/');
  };

  const isAdmin = user.roles && user.roles.includes('admin');

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h3 className="mb-0">Bienvenido, {user.name}</h3>
              <button onClick={handleLogout} className="btn btn-sm btn-danger">
                Cerrar Sesión
              </button>
            </div>
            <div className="card-body">
              <ul className="nav nav-tabs">
                <li className="nav-item">
                  <a
                    className={`nav-link ${selectedView === 'list' ? 'active' : ''}`}
                    href="#"
                    onClick={() => setSelectedView('list')}
                  >
                    Listado de personas
                  </a>
                </li>
                {isAdmin && (
                  <li className="nav-item">
                    <a
                      className={`nav-link ${selectedView === 'upload' ? 'active' : ''}`}
                      href="#"
                      onClick={() => setSelectedView('upload')}
                    >
                      Cargar personas
                    </a>
                  </li>
                )}
              </ul>
              <div className="p-3">
                {selectedView === 'list' ? <PeopleList /> : <UploadPeople />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;