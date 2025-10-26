import { useState } from 'react';
import Header from '../components/Header.jsx';
import OffcanvasMenu from '../components/OffcanvasMenu.jsx';

export default function Login() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [pwd, setPwd] = useState('');
  const [emailError, setEmailError] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email.trim())) {
      setEmailError('Por favor, ingresa un correo válido.');
      return;
    }
    setEmailError('');
    // Aquí iría tu login real
    // show a toast / UI feedback (no alert)
    console.log('✅ Login exitoso con:', email);
  };

  return (
    <>
      <Header onOpenMenu={() => setMenuOpen(true)} />
      <OffcanvasMenu open={menuOpen} onClose={()=>setMenuOpen(false)} />

      <main className="login-main">
        <div className="login-card">
          <h1>Iniciar sesión</h1>
          <form onSubmit={onSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="email">Correo electrónico</label>
              <input
                id="email"
                type="email"
                value={email}
                className={emailError ? 'invalid' : ''}
                placeholder="ejemplo@correo.com"
                onChange={(e)=>setEmail(e.target.value)}
                required
              />
              {emailError && <small className="error">{emailError}</small>}
            </div>

            <div className="form-group">
              <label htmlFor="password">Contraseña</label>
              <input
                id="password"
                type="password"
                value={pwd}
                placeholder="********"
                onChange={(e)=>setPwd(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">Ingresar</button>
          </form>
        </div>
      </main>

      <footer className="login-footer">
        <p>© 2025 Apple Store Online — Proyecto académico</p>
      </footer>
    </>
  );
}
