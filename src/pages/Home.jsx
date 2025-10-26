import { useEffect, useRef, useState } from 'react';
import Header from '../components/Header.jsx';
import OffcanvasMenu from '../components/OffcanvasMenu.jsx';
import Footer from '../components/Footer.jsx';
import ProductSection from '../components/ProductSection.jsx';

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const sections = containerRef.current?.querySelectorAll('section') ?? [];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          e.target.classList.toggle('active', e.isIntersecting && e.intersectionRatio > 0.5);
        });
      },
      { threshold: [0, 0.5, 1] }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <Header onOpenMenu={() => setMenuOpen(true)} />
      <OffcanvasMenu open={menuOpen} onClose={()=>setMenuOpen(false)} />

      <main ref={containerRef}>
        <ProductSection
          id="Iphone"
          titulo="Iphone 17 Pro"
          precio="$999.99"
          img="/images/Iphone17pro.png"
          detalleId="iphone"
        />
        <ProductSection
          id="Macbook"
          titulo="Macbook Pro"
          precio="$1999.99"
          img="/images/MacbookPro.png"
          detalleId="macbook"
        />
        <ProductSection
          id="AppleVision"
          titulo="Apple Vision"
          precio="$3499.99"
          img="/images/AppleVision.png"
          detalleId="vision"
        />
        <ProductSection
          id="AppleWatch"
          titulo="Apple Watch Series 9"
          precio="$399.99"
          img="/images/AppleWatch.png"
          detalleId="watch"
        />
        <ProductSection
          id="Accesorios"
          titulo="Accesorios"
          precio="Desde $19.99"
          img="/images/AppleAccesories.png"
          detalleId="accesorios"
        />
      </main>

      <Footer />
    </>
  );
}
