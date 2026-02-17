import { useEffect, useState } from "react";
import axios from "axios";

function UploadImagen() {
  const API = "http://localhost:4000/api/imagenes";

  const [titulo, setTitulo] = useState("");
  const [file, setFile] = useState(null);
  const [imagenes, setImagenes] = useState([]);

  function cargar() {
    axios.get(API).then((res) => setImagenes(res.data));
  }

  useEffect(() => {
    cargar();
  }, []);

  function subir(e) {
    e.preventDefault();

    const fd = new FormData();
    fd.append("titulo", titulo);
    fd.append("imagen", file);

    axios.post(API, fd).then(() => {
      setTitulo("");
      setFile(null);
      cargar();
    });
  }

  function borrar(id) {
    axios.delete(`${API}/${id}`).then(() => cargar());
  }

  return (
    <div>
      <h2>Subida de imágenes (Multer + MySQL)</h2>

      <form onSubmit={subir}>
        <input
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Título"
        />

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button type="submit">Subir</button>
      </form>

      <hr />

      {imagenes.map((img) => (
        <div key={img.id} style={{ marginBottom: 15 }}>
          <p>
            <b>{img.titulo}</b>
          </p>
          <img src={img.url} width="200" alt={img.titulo} />
          <br />
          <button onClick={() => borrar(img.id)}>Borrar</button>
        </div>
      ))}
    </div>
  );
}

export default UploadImagen;