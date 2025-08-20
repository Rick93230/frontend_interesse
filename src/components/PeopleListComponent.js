import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PeopleList = () => {
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [expandedRow, setExpandedRow] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPeople = async () => {
      setLoading(true);
      setError(null);
      const token = localStorage.getItem('access_token');
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL}/personas?page=${page}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.status === 401 || response.status === 419) {
          localStorage.clear();
          navigate('/');
          return;
        }

        if (!response.ok) {
          throw new Error('Error al obtener los datos de las personas. Por favor, intente de nuevo.');
        }

        const data = await response.json();
        setPeople(data.data);
        setTotalPages(data.meta.total_paginas);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPeople();
  }, [page, navigate]);

  const toggleRow = (id) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
    }
  };

  if (loading) return <div>Cargando listado de personas...</div>;
  if (error) return <div className="alert alert-danger mt-3">{error}</div>;

  return (
    <div className="mt-3">
      <h4>Listado de personas</h4>
      
      <div className="overflow-auto" style={{ maxHeight: '400px' }}>
        <table className="table table-striped table-hover">
          <thead className="table-dark" style={{ position: 'sticky', top: 0, zIndex: 1 }}>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
            </tr>
          </thead>
          <tbody>
            {people.length > 0 ? (
              people.map((person) => (
                <React.Fragment key={person.id}>
                  <tr onClick={() => toggleRow(person.id)} style={{ cursor: 'pointer' }}>
                    <td>{person.id}</td>
                    <td>{person.nombre}</td>
                  </tr>
                  {expandedRow === person.id && (
                    <tr className="table-secondary">
                      <td colSpan="2">
                        <div className="p-2">
                          <strong>Teléfonos:</strong>
                          <ul>
                            {person.telefonos.map((tel, index) => (
                              <li key={index}>{tel}</li>
                            ))}
                          </ul>
                          <strong>Direcciones:</strong>
                          <ul>
                            {person.direcciones.map((dir, index) => (
                              <li key={index}>{dir}</li>
                            ))}
                          </ul>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            ) : (
              <tr>
                <td colSpan="2" className="text-center">No se encontraron personas.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {totalPages > 1 && (
        <nav aria-label="Page navigation example">
          <ul className="pagination justify-content-center">
            <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
              <a className="page-link" href="#" onClick={() => handlePageChange(page - 1)}>Anterior</a>
            </li>
            {[...Array(totalPages)].map((_, i) => (
              <li key={i} className={`page-item ${page === i + 1 ? 'active' : ''}`}>
                <a className="page-link" href="#" onClick={() => handlePageChange(i + 1)}>{i + 1}</a>
              </li>
            ))}
            <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
              <a className="page-link" href="#" onClick={() => handlePageChange(page + 1)}>Siguiente</a>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
};

export default PeopleList;