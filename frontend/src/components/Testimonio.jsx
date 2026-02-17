function Testimonio({ nombre, pais, texto }) {
  return (
    <div>
      <h3>{nombre}</h3>
      <p>{pais}</p>
      <p>{texto}</p>
    </div>
  );
}

export default Testimonio;