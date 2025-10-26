export default function OffcanvasMenu({ open, onClose }) {
  return (
    <>
      <div className={`backdrop ${open ? 'active' : ''}`} onClick={onClose} />
      <aside className={`aside ${open ? 'active' : ''}`} aria-hidden={!open}>
        <button className="close" onClick={onClose} aria-label="Cerrar">&times;</button>
        <a href=""> Apple</a>
        <a href="">Tienda</a>
        <a href="">Mac</a>
        <a href="">iPad</a>
        <a href="">iPhone</a>
        <a href="">Watch</a>
        <a href="">AirPods</a>
        <a href="">TV y Casa</a>
        <a href="">Entretenimiento</a>
        <a href="">Accesorios</a>
        <a href="">Soporte</a>
        <a href="">Buscar</a>
        <a href="">Bolsa</a>
      </aside>
    </>
  );
}
