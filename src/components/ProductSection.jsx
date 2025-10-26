import { Link } from 'react-router-dom';

export default function ProductSection({ id, titulo, precio, img, detalleId }) {
  return (
    <section id={id} className="active-check">
      <div className="content">
        <img src={img} alt={titulo} className="product-img" />
        <h1>{titulo}</h1>
        <p>Desde {precio}</p>
        <div className="buttons">
          <a href="#" className="btn" onClick={(e)=>e.preventDefault()}>Comprar</a>
          <Link to={`/producto/${detalleId}`} className="btn">Más información</Link>
        </div>
      </div>
    </section>
  );
}
