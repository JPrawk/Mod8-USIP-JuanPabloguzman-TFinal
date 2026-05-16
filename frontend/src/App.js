import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [cv, setCv] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/cv')
      .then(res => res.json())
      .then(data => {
        setCv(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading">Cargando CV...</div>;
  if (!cv) return <div className="loading">Error al cargar datos</div>;

  return (
    <div className="cv-container">
      <div className="cv-card">
        <div className="cv-header">
          <img src={cv.foto} alt="Foto de perfil" className="cv-foto" />
          <div className="cv-info">
            <h1>{cv.nombre} {cv.apellido}</h1>
            <p className="cv-ciudad">📍 {cv.ciudad}</p>
          </div>
        </div>
        <div className="cv-section">
          <h2>🎓 Formación Académica</h2>
          <div className="formacion-list">
            {cv.formacion.map((f, i) => (
              <div key={i} className="formacion-item">
                <h3>{f.titulo}</h3>
                <p>{f.institucion} — {f.anio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;