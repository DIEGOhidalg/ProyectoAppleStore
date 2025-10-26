import { Link } from 'react-router-dom';

export default function Header({ onOpenMenu }) {
  return (
    <header className="app-header">
      <Link to="/" className="logo">
        <img src="/images/AppleStoreOnlineLogo.png" alt="Apple Store Online" />
      </Link>

      <nav className="center desktop">
        <a href="#Iphone">Iphone 17 Pro</a>
        <a href="#Macbook">Macbook Pro</a>
        <a href="#AppleVision">Apple Vision</a>
        <a href="#AppleWatch">Apple Watch</a>
        <a href="#Accesorios">Accesorios</a>
      </nav>

      <nav className="right">
        <a href="#" className="desktop" onClick={(e)=>e.preventDefault()}>Tienda</a>
        <Link to="/cuenta" className="desktop">Cuenta</Link>
        <a href="#" onClick={(e)=>{ e.preventDefault(); onOpenMenu?.(); }} id="menuBtn">Menu</a>
      </nav>
    </header>
  );
}
