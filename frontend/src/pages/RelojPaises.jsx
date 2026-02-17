import { useState, useEffect } from "react";

function RelojPaises() {
  const [pais, setPais] = useState("España");
  const [hora, setHora] = useState(new Date());

  useEffect(() => {
    const intervalo = setInterval(() => {
      setHora(new Date());
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);

  function calcularHora() {
    const nuevaHora = new Date(hora);

    if (pais === "Portugal") nuevaHora.setHours(nuevaHora.getHours() - 1);
    if (pais === "Argentina") nuevaHora.setHours(nuevaHora.getHours() - 4);
    if (pais === "Australia") nuevaHora.setHours(nuevaHora.getHours() + 9);

    return nuevaHora.toLocaleTimeString();
  }

  return (
    <div>
      <h2>Reloj Internacional</h2>

      <select onChange={(e) => setPais(e.target.value)}>
        <option>España</option>
        <option>Portugal</option>
        <option>Argentina</option>
        <option>Australia</option>
      </select>

      <h3>{pais}</h3>
      <p>{calcularHora()}</p>
    </div>
  );
}

export default RelojPaises;