import Testimonio from "../components/Testimonio"; //.. pq tengo que subir un nivel para entr

function Home() {

  const testimonios = [
    {
      nombre: "Avril",
      pais: "España",
      texto: "React me está costando pero lo voy a dominar."
    }
  ];

  return (
    <div>
      <h2>Testimonios</h2>

      {testimonios.map((t, index) => ( //recorrer el Map
        <Testimonio //por cada componente, lo renderizamos en un componente
          key={index}
          nombre={t.nombre}
          pais={t.pais}
          texto={t.texto}
        />
      ))}

    </div>
  );
}

export default Home;