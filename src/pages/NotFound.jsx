import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="container py-5">
      <h1 className="mb-3">404</h1>
      <p>La página solicitada no existe.</p>
      <Link to="/" className="btn btn-dark mt-3">Ir al inicio</Link>
    </main>
  );
}
