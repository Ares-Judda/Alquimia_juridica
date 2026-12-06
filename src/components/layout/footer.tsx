import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-inner">
        <div><p className="footer-brand">Alquimia Jurídica</p><p>Abogados y Peritos</p></div>
        <nav aria-label="Navegación del pie de página">
          <Link href="/nosotros">Nosotros</Link>
          <Link href="/nosotros/equipo">Equipo</Link>
          <Link href="/servicios">Servicios jurídicos</Link>
          <Link href="/peritajes">Peritajes</Link>
          <Link href="/capacitacion">Capacitación y eventos</Link>
          <Link href="/publicaciones">Publicaciones</Link>
          <Link href="/publicaciones#biblioteca">Biblioteca jurídica</Link>
          <Link href="/contacto">Contacto</Link>
        </nav>
        <p>Alquimia Jurídica</p>
      </div>
    </footer>
  );
}
