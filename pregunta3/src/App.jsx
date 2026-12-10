import { useState, useEffect } from "react";

function App() {
  const [universidades, setUniversidades] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("http://universities.hipolabs.com/search?country=Peru")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Error al consultar");
        }
        return res.json();
      })
      .then((data) => {
        setUniversidades(data);
        setCargando(false);
      })
      .catch(() => {
        setError(true);
        setCargando(false);
      });
  }, []);

  const filtradas = universidades.filter((u) =>
    u.name.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div>
      <h1>Universidades del Perú</h1>

      <input
        type="text"
        placeholder="Buscar universidad..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {cargando && <p>Cargando...</p>}
      {error && <p>Error al cargar las universidades.</p>}

      <ul>
        {filtradas.map((u, index) => (
          <li key={index}>
            <b>{u.name}</b> - {u.country} <br />
            Dominio: {u.domains[0]} <br />
            Web: <a href={u.web_pages[0]} target="_blank">{u.web_pages[0]}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;