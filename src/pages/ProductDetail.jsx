import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header.jsx';
import OffcanvasMenu from '../components/OffcanvasMenu.jsx';
import Footer from '../components/Footer.jsx';
import { PRODUCTS } from '../data/products.js';

export default function ProductDetail() {
  const { id } = useParams();
  const [menuOpen, setMenuOpen] = useState(false);
  const [data, setData] = useState(null);
  const [state, setState] = useState({ loading: true, error: null });

  useEffect(() => {
    let mounted = true;

    // Simula fetch asíncrono (podrías remplazar por fetch('/api/products/:id'))
    const load = async () => {
      try {
        setState({ loading: true, error: null });
        await new Promise(r => setTimeout(r, 250)); // “latencia”
        const product = PRODUCTS[id];
        if (!product) throw new Error('Producto no encontrado');
        if (mounted) setData(product);
      } catch (err) {
        if (mounted) setState({ loading: false, error: err.message });
        return;
      }
      if (mounted) setState({ loading: false, error: null });
    };

    load();
    return () => { mounted = false; };
  }, [id]);

  return (
    <>
      <Header onOpenMenu={() => setMenuOpen(true)} />
      <OffcanvasMenu open={menuOpen} onClose={()=>setMenuOpen(false)} />

      <main className="detalle-container">
        {state.loading && <p>Cargando…</p>}
        {state.error && <p>{state.error}</p>}

        {!state.loading && !state.error && data && (
          <div className="detalle-card">
            <div className="detalle-media">
              <img src={data.imagen} alt={data.nombre} className="product-img" />
            </div>
            <div className="detalle-info">
              <h1>{data.nombre}</h1>
              <p className="precio">{data.precio}</p>
              <p className="descripcion">{data.descripcion}</p>

              <div className="detalle-divider" />

              <div className="buttons">
                <a href="#" className="btn btn--primary" onClick={(e)=>e.preventDefault()}>Comprar</a>
                <Link to="/" className="btn btn--ghost">Volver</Link>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
