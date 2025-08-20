import React, { useState } from 'react';

const UploadPeople = () => {
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.name.endsWith('.xlsx')) {
        setFile(droppedFile);
        setMessage(`Archivo seleccionado: ${droppedFile.name}`);
        setError(null);
      } else {
        setFile(null);
        setMessage(null);
        setError('Por favor, suelta un archivo .xlsx válido.');
      }
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.name.endsWith('.xlsx')) {
        setFile(selectedFile);
        setMessage(`Archivo seleccionado: ${selectedFile.name}`);
        setError(null);
      } else {
        setFile(null);
        setMessage(null);
        setError('Por favor, selecciona un archivo .xlsx válido.');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    const token = localStorage.getItem('access_token');
    if (!file || !token) {
      setError('No se ha seleccionado ningún archivo o no se encontró el token de autenticación.');
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append('file', file); 

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/upload-excel`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData,
      });

      const result = await response.json();
      if (response.ok) {
        setMessage('Archivo subido exitosamente.');
        setFile(null);
        setError(null);
      } else {
        setError(result.error || 'Error al subir el archivo.');
        setMessage(null);
      }
    } catch (err) {
      setError('Ocurrió un error al intentar subir el archivo.');
      setMessage(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-3">
      <h4>Cargar personas</h4>
      <p>Arrastra y suelta un archivo **.xlsx** en el área de abajo, o haz clic para seleccionarlo.</p>
      <form onSubmit={handleSubmit}>
        <div
          className={`border border-2 rounded p-5 text-center ${dragActive ? 'border-primary' : 'border-dashed'}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => document.getElementById('file-input').click()}
          style={{ cursor: 'pointer' }}
        >
          <input
            type="file"
            id="file-input"
            onChange={handleFileChange}
            accept=".xlsx"
            style={{ display: 'none' }}
          />
          {file ? (
            <p className="fw-bold text-success">Archivo listo: {file.name}</p>
          ) : (
            <p className="text-muted">Arrastra y suelta tu archivo aquí</p>
          )}
        </div>
        
        {message && <div className="alert alert-success mt-3">{message}</div>}
        {error && <div className="alert alert-danger mt-3">{error}</div>}

        <div className="d-grid mt-3">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={!file || loading}
          >
            {loading ? 'Subiendo...' : 'Enviar archivo'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UploadPeople;