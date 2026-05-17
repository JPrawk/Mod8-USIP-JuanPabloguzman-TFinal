const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

function connectWithRetry() {
  const db = mysql.createConnection({
    host: process.env.DB_HOST || 'database',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root123',
    database: process.env.DB_NAME || 'cvdb'
  });

  db.connect((err) => {
    if (err) {
      console.log('Error conectando a MySQL, reintentando en 3s...', err.message);
      setTimeout(connectWithRetry, 3000);
      return;
    }
    console.log('Conectado a MySQL');

    app.get('/cv', (req, res) => {
      const query = `
        SELECT p.nombre, p.apellido, p.ciudad, p.foto,
               f.id, f.titulo, f.institucion, f.anio, f.categoria
        FROM persona p
        LEFT JOIN formacion f ON p.id = f.persona_id
        ORDER BY f.categoria, f.anio DESC
      `;
      db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        const persona = {
          nombre: results[0].nombre,
          apellido: results[0].apellido,
          ciudad: results[0].ciudad,
          foto: results[0].foto,
          formacion: results.map(r => ({
            id: r.id,
            titulo: r.titulo,
            institucion: r.institucion,
            anio: r.anio,
            categoria: r.categoria
          }))
        };
        res.json(persona);
      });
    });

    app.post('/cv/formacion', (req, res) => {
      const { titulo, institucion, anio, categoria } = req.body;
      const query = 'INSERT INTO formacion (titulo, institucion, anio, categoria, persona_id) VALUES (?, ?, ?, ?, 1)';
      db.query(query, [titulo, institucion, anio, categoria], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: result.insertId, titulo, institucion, anio, categoria });
      });
    });

    app.delete('/cv/formacion/:id', (req, res) => {
      const { id } = req.params;
      db.query('DELETE FROM formacion WHERE id = ?', [id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Eliminado correctamente' });
      });
    });
  });
}

connectWithRetry();
app.listen(4000, () => console.log('Backend corriendo en puerto 4000'));