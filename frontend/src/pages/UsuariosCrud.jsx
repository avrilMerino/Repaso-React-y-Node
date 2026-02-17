import { useEffect, useState } from "react";
import axios from "axios";

function UsuariosCrud() {
  const [usuarios, setUsuarios] = useState([]);
  const [nombre, setNombre] = useState("");

  const API = "http://localhost:4000/api/usuarios";

  useEffect(() => {
    obtenerUsuarios();
  }, []);

  function obtenerUsuarios() {
    axios.get(API).then((res) => {
      setUsuarios(res.data);
    });
  }

  function crearUsuario() {
    axios.post(API, { nombre }).then(() => {
      setNombre("");
      obtenerUsuarios();
    });
  }

  function borrarUsuario(id) {
    axios.delete(`${API}/${id}`).then(() => {
      obtenerUsuarios();
    });
  }

  return (
    <div>
      <h2>CRUD Usuarios</h2>

      <input
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        placeholder="Nombre"
      />
      <button onClick={crearUsuario}>Crear</button>

      <ul>
        {usuarios.map((u) => (
          <li key={u.id}>
            {u.nombre}
            <button onClick={() => borrarUsuario(u.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UsuariosCrud;