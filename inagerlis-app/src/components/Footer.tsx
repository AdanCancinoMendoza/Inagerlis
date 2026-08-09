export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer
            style={{
                backgroundColor: 'var(--text-primary)',
                color: '#ffffff',
                padding: '4rem 0 2rem 0',
                borderTop: '1px solid var(--border-medium)',
                width: '100%',
                fontFamily: 'var(--font-sans)'
            }}
        >
            <div className="container">
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        flexWrap: 'wrap',
                        gap: '2.5rem',
                        marginBottom: '3rem'
                    }}
                    className="footer-grid"
                >
                    {/* Logo & Slogan */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '320px' }}>
                        <img
                            src="/images/logo.png"
                            alt="Inagerlis"
                            style={{
                                width: '160px',
                                height: 'auto',
                                objectFit: 'contain',
                                filter: 'brightness(0) invert(1)',
                            }}
                        />
                        <p style={{ color: '#9ca3af', fontSize: '0.875rem' }}>
                            Desarrollamos soluciones de software a la medida para guiar la transformación tecnológica de tu negocio con total transparencia.
                        </p>
                    </div>

                    {/* Directory Links */}
                    <div style={{ display: 'flex', gap: '4rem' }} className="footer-links">
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-green-pastel)' }}>
                                Secciones
                            </span>
                            <a href="#inicio" style={{ fontSize: '0.875rem', color: '#d1d5db' }} className="foot-link">Inicio</a>
                            <a href="#crm" style={{ fontSize: '0.875rem', color: '#d1d5db' }} className="foot-link">CRM en desarrollo</a>
                            <a href="#servicios" style={{ fontSize: '0.875rem', color: '#d1d5db' }} className="foot-link">Software a la Medida</a>
                            <a href="#metodo" style={{ fontSize: '0.875rem', color: '#d1d5db' }} className="foot-link">Garantía Inagerlis</a>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-green-pastel)' }}>
                                Contacto
                            </span>
                            <span style={{ fontSize: '0.875rem', color: '#d1d5db' }}>inagerlis.dev69@gmail.com</span>
                            <span style={{ fontSize: '0.875rem', color: '#d1d5db' }}>+52 237 112 7092</span>
                            <span style={{ fontSize: '0.875rem', color: '#d1d5db' }}>+52 249 153 7727</span>
                            <span style={{ fontSize: '0.875rem', color: '#d1d5db' }}>Prueba Gratis 3 Meses</span>
                        </div>
                    </div>
                </div>

                {/* Lower copyright bar */}
                <div style={{
                    borderTop: '1px solid #374151',
                    paddingTop: '2.0rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    fontSize: '0.8rem',
                    color: '#9ca3af'
                }}>
                    <span>&copy; {currentYear} Inagerlis. Todos los derechos reservados.</span>
                </div>
            </div >
            <style>{`
        .foot-link:hover {
          color: var(--color-green-accent) !important;
        }
        @media (max-width: 600px) {
          .footer-grid {
            flex-direction: column !important;
            gap: 2rem !important;
          }
          .footer-links {
            gap: 2.5rem !important;
            width: 100% !important;
            justify-content: space-between !important;
          }
        }
      `}</style>
        </footer >
    );
}
