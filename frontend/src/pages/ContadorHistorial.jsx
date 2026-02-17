import { useState, useEffect } from "react";

function ContadorHistorial() {
  const [contador, setContador] = useState(0);
  const [historial, setHistorial] = useState([0]);

  function incrementar() {
    const nuevo = contador + 1;
    setContador(nuevo);
    setHistorial([...historial, nuevo]);
  }

  function decrementar() {
    const nuevo = contador - 1;
    setContador(nuevo);
    setHistorial([...historial, nuevo]);
  }

  // useEffect estilo "ciclo de vida"
  useEffect(() => {
    document.title = `Contador: ${contador}`;
  }, [contador]);

  return (
    <div>
      <h2>Contador: {contador}</h2>
      <button onClick={decrementar}>-</button>
      <button onClick={incrementar}>+</button>

      <h3>Historial</h3>
      <ul>
        {historial.map((valor, index) => (
          <li key={index}>{valor}</li>
        ))}
      </ul>
    </div>
  );
}

export default ContadorHistorial;