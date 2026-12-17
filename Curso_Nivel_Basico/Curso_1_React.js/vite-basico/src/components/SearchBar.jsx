
export function SearchBar() {
  return (
    <>
      <section className="search-box">
        <label>
          Ciudad
          <input type="text" placeholder="Santiago, Chile" />
        </label>
        <label>
          Tipo
          <input type="text" placeholder="Apartamento" />
        </label>
        <label>
          Huéspedes
          <input type="number" placeholder="2" />
        </label>
        <button>Buscar</button>
      </section>
      <p className="search-info">
        Resultados de búsqueda para <strong>{'Sin búsqueda'}</strong>
      </p>
    </>
  );
}
