import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import ContadorHistorial from "./pages/ContadorHistorial";
import RelojPaises from "./pages/RelojPaises";
import UsuariosCrud from "./pages/UsuariosCrud";
import UploadImagen from "./pages/UploadImagen";

function App() {
  return (
    <BrowserRouter>
      <div>
        <h1>Hola funciona</h1>

        <nav>
          <Link to="/">Home</Link> |{" "}
          <Link to="/contador">Contador</Link> |{" "}
          <Link to="/reloj">Reloj</Link> |{" "}
          <Link to="/usuarios">Usuarios</Link> |{" "}
          <Link to="/upload">Upload</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contador" element={<ContadorHistorial />} />
          <Route path="/reloj" element={<RelojPaises />} />
          <Route path="/usuarios" element={<UsuariosCrud />} />
          <Route path="/upload" element={<UploadImagen />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;