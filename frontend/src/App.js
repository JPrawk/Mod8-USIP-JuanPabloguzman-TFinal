import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [cv, setCv] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [newItem, setNewItem] = useState({ titulo: '', institucion: '', anio: '', categoria: 'Cursos' });
  const [activeTab, setActiveTab] = useState('Titulos Licenciatura y Postgrados');

  const fetchCV = () => {
    fetch('/api/cv')
      .then(res => res.json())
      .then(data => { setCv(data); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { fetchCV(); }, []);

  const handleAdd = () => {
    if (!newItem.titulo || !newItem.institucion || !newItem.anio) return;
    fetch('/api/cv/formacion', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newItem)
    })
      .then(res => res.json())
      .then(() => {
        fetchCV();
        setNewItem({ titulo: '', institucion: '', anio: '', categoria: 'Cursos' });
        setShowForm(false);
      });
  };

  const handleDelete = (id) => {
    if (!window.confirm('¿Eliminar este registro?')) return;
    fetch(`/api/cv/formacion/${id}`, { method: 'DELETE' })
      .then(() => fetchCV());
  };

  if (loading) return <div className="loading">Cargando CV...</div>;
  if (!cv) return <div className="loading">Error al cargar datos</div>;

  const categorias = ['Titulos Licenciatura y Postgrados', 'Cursos'];
  const filtrados = cv.formacion.filter(f => f.categoria === activeTab);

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
          <div className="section-header">
            <h2>🎓 Formacion Academica</h2>
            <button className="btn-add" onClick={() => setShowForm(!showForm)}>
              {showForm ? '✕ Cancelar' : '+ Agregar'}
            </button>
          </div>

          {showForm && (
            <div className="form-add">
              <input placeholder="Titulo" value={newItem.titulo}
                onChange={e => setNewItem({ ...newItem, titulo: e.target.value })} />
              <input placeholder="Institucion" value={newItem.institucion}
                onChange={e => setNewItem({ ...newItem, institucion: e.target.value })} />
              <input placeholder="Año" value={newItem.anio}
                onChange={e => setNewItem({ ...newItem, anio: e.target.value })} />
              <select value={newItem.categoria}
                onChange={e => setNewItem({ ...newItem, categoria: e.target.value })}>
                <option>Titulos Licenciatura y Postgrados</option>
                <option>Cursos</option>
              </select>
              <button className="btn-save" onClick={handleAdd}>Guardar</button>
            </div>
          )}

          <div className="tabs">
            {categorias.map(cat => (
              <button key={cat}
                className={`tab ${activeTab === cat ? 'active' : ''}`}
                onClick={() => setActiveTab(cat)}>
                {cat === 'Titulos Licenciatura y Postgrados' ? '🎓 Titulos' : '📚 Cursos'}
              </button>
            ))}
          </div>

          <div className="formacion-list">
            {filtrados.map((f, i) => (
              <div key={i} className="formacion-item">
                <div className="formacion-content">
                  <h3>{f.titulo}</h3>
                  <p>{f.institucion} — {f.anio}</p>
                </div>
                <button className="btn-delete" onClick={() => handleDelete(f.id)}>🗑</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;