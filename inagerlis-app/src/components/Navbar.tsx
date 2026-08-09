import { useState } from 'react';
import { motion } from 'motion/react';

interface NavbarProps {
    onContactClick: () => void;
}

export default function Navbar({ onContactClick }: NavbarProps) {
    const [isOpen, setIsOpen] = useState(false);

    const handleMobileContact = () => {
        setIsOpen(false);
        onContactClick();
    };

    const handleMobileLinkClick = () => {
        setIsOpen(false);
    };

    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
                duration: 0.5,
                ease: 'easeOut',
            }}
            style={{
                position: 'sticky',
                top: 0,
                zIndex: 1000,
                backgroundColor: 'rgba(255, 255, 255, 0.90)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                borderBottom: '1px solid var(--border-light)',
                width: '100%',
            }}
        >
            <div
                className="container navbar-container"
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    height: '70px',
                }}
            >
                {/* =========================
                    LOGO
                ========================== */}
                <a
                    href="#inicio"
                    aria-label="Inagerlis - Inicio"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        textDecoration: 'none',
                    }}
                >
                    <img
                        src="/images/Logo2.png"
                        alt="Inagerlis"
                        style={{
                            width: '185px',
                            height: '65px',
                            objectFit: 'contain',
                            display: 'block',
                        }}
                    />
                </a>

                {/* =========================
                    MENÚ DESKTOP
                ========================== */}
                <nav
                    className="desktop-nav"
                    aria-label="Navegación principal"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '2rem',
                    }}
                >
                    <a
                        href="#inicio"
                        className="nav-link"
                        style={{
                            fontWeight: 500,
                            fontSize: '0.95rem',
                        }}
                    >
                        Inicio
                    </a>

                    <a
                        href="#crm"
                        className="nav-link"
                        style={{
                            fontWeight: 500,
                            fontSize: '0.95rem',
                        }}
                    >
                        Nuestro CRM
                    </a>

                    <a
                        href="#servicios"
                        className="nav-link"
                        style={{
                            fontWeight: 500,
                            fontSize: '0.95rem',
                        }}
                    >
                        Software a la Medida
                    </a>

                    <a
                        href="#metodo"
                        className="nav-link"
                        style={{
                            fontWeight: 500,
                            fontSize: '0.95rem',
                        }}
                    >
                        Garantía Inagerlis
                    </a>

                    <button
                        onClick={onContactClick}
                        className="btn btn-primary"
                        style={{
                            padding: '0.6rem 1.25rem',
                        }}
                    >
                        Prueba Gratis 3 Meses
                    </button>
                </nav>

                {/* =========================
                    BOTÓN MENÚ MÓVIL
                ========================== */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
                    aria-expanded={isOpen}
                    style={{
                        display: 'none',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '6px',
                        color: 'var(--text-primary)',
                    }}
                    className="mobile-toggle"
                >
                    <svg
                        width="26"
                        height="26"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        {isOpen ? (
                            <>
                                <path d="M18 6L6 18" />
                                <path d="M6 6L18 18" />
                            </>
                        ) : (
                            <>
                                <path d="M4 6H20" />
                                <path d="M4 12H20" />
                                <path d="M4 18H20" />
                            </>
                        )}
                    </svg>
                </button>
            </div>

            {/* =========================
                MENÚ MÓVIL
            ========================== */}
            {isOpen && (
                <motion.div
                    initial={{
                        opacity: 0,
                        height: 0,
                    }}
                    animate={{
                        opacity: 1,
                        height: 'auto',
                    }}
                    exit={{
                        opacity: 0,
                        height: 0,
                    }}
                    transition={{
                        duration: 0.25,
                    }}
                    className="mobile-drawer"
                    style={{
                        backgroundColor: 'var(--bg-primary)',
                        borderTop: '1px solid var(--border-light)',
                        borderBottom: '1px solid var(--border-light)',
                        padding: '1.5rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1.25rem',
                    }}
                >
                    <a
                        href="#inicio"
                        onClick={handleMobileLinkClick}
                        className="mobile-nav-link"
                        style={{
                            fontWeight: 500,
                        }}
                    >
                        Inicio
                    </a>

                    <a
                        href="#crm"
                        onClick={handleMobileLinkClick}
                        className="mobile-nav-link"
                        style={{
                            fontWeight: 500,
                        }}
                    >
                        Nuestro CRM
                    </a>

                    <a
                        href="#servicios"
                        onClick={handleMobileLinkClick}
                        className="mobile-nav-link"
                        style={{
                            fontWeight: 500,
                        }}
                    >
                        Software a la Medida
                    </a>

                    <a
                        href="#metodo"
                        onClick={handleMobileLinkClick}
                        className="mobile-nav-link"
                        style={{
                            fontWeight: 500,
                        }}
                    >
                        Garantía Inagerlis
                    </a>

                    <button
                        onClick={handleMobileContact}
                        className="btn btn-primary"
                        style={{
                            width: '100%',
                            marginTop: '0.25rem',
                        }}
                    >
                        Prueba Gratis 3 Meses
                    </button>
                </motion.div>
            )}

            {/* =========================
                ESTILOS RESPONSIVOS
            ========================== */}
            <style>{`
                .nav-link {
                    color: var(--text-primary);
                    text-decoration: none;
                    transition:
                        color 0.2s ease,
                        transform 0.2s ease;
                }

                .nav-link:hover {
                    color: var(--color-green-accent);
                }

                .mobile-nav-link {
                    color: var(--text-primary);
                    text-decoration: none;
                    transition: color 0.2s ease;
                }

                .mobile-nav-link:hover {
                    color: var(--color-green-accent);
                }

                .mobile-toggle {
                    transition:
                        color 0.2s ease,
                        transform 0.2s ease;
                }

                .mobile-toggle:hover {
                    color: var(--color-green-accent);
                }

                .mobile-toggle:active {
                    transform: scale(0.92);
                }

                @media (max-width: 768px) {
                    .desktop-nav {
                        display: none !important;
                    }

                    .mobile-toggle {
                        display: block !important;
                    }
                }

                @media (max-width: 480px) {
                    .navbar-container {
                        height: 64px !important;
                    }
                    .mobile-drawer {
                        padding: 1.25rem !important;
                    }
                }
            `}</style>
        </motion.header>
    );
}