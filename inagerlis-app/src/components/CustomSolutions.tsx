import { useState, useEffect } from 'react';
import { motion, type Variants } from 'motion/react';

export default function CustomSolutions() {
    const categories = [
        {
            title: 'Gestor y Citas para Clínicas',
            description: 'Formatos clínicos a la medida, agenda interactiva de médicos y recordatorios automatizados de consulta.',
            features: ['Historial clínico digital a la mano', 'Agenda inteligente de médicos/médicas', 'Ahorro de tiempo en recepción'],
            image: '/images/sector_clinica.png'
        },
        {
            title: 'Inventarios y Venta (Retail)',
            description: 'Monitorea tus niveles de stock en tiempo real, registra transacciones de tus puntos de venta y genera reportes diarios.',
            features: ['Monitoreo de stock en tiempo real', 'Alerta de producto por agotarse', 'Reportes de ventas automatizados'],
            image: '/images/sector_retail.png'
        },
        {
            title: 'Servicios e Informes Express',
            description: 'Controla órdenes de servicio, tareas de técnicos en campo, cotizaciones y seguimientos rápidos desde un portal único.',
            features: ['Órdenes de servicio móviles', 'Generador rápido de cotizaciones', 'Historial digital por cliente'],
            image: '/images/sector_servicios.png'
        },
        {
            title: 'Gimnasios y Centros Fitness',
            description: 'Administración de membresías activas, control de fechas de pagos de clientes y catálogo interactivo de rutinas.',
            features: ['Registro de vencimientos de socios', 'Monitoreo de accesos y aforo', 'Recordatorios de pago mensuales'],
            image: '/images/sector_gimnasio.png'
        },
        {
            title: 'Restaurantes y Cafeterías',
            description: 'Comandas digitales instantáneas para cocina, menú interactivo y control financiero integrado para evitar mermas.',
            features: ['Comandas móviles de meseros/meseras', 'Reporte detallado de caja', 'Menú QR de autoservicio'],
            image: '/images/sector_restaurante.png'
        },
        {
            title: 'Hoteles y Alojamientos',
            description: 'Control de disponibilidad por habitación, check-in express y registro total de consumos adicionales por huésped.',
            features: ['Panel de ocupación semanal', 'Control de tarifas dinámicas', 'Estado de limpieza de cuartos'],
            image: '/images/sector_hotel.png'
        }
    ];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    let visibleCols = 3;
    if (windowWidth < 640) {
        visibleCols = 1;
    } else if (windowWidth < 1024) {
        visibleCols = 2;
    }

    const maxIndex = Math.max(0, categories.length - visibleCols);

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
    };

    const handleNext = () => {
        setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    };

    useEffect(() => {
        if (isHovered) return;
        const interval = setInterval(() => {
            handleNext();
        }, 4000);
        return () => clearInterval(interval);
    }, [currentIndex, isHovered, visibleCols, maxIndex]);

    // Keep current index in bound during resize
    useEffect(() => {
        if (currentIndex > maxIndex) {
            setCurrentIndex(maxIndex);
        }
    }, [visibleCols, maxIndex, currentIndex]);

    const headerVariants: Variants = {
        hidden: { opacity: 0, y: -20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <section
            id="servicios"
            style={{
                backgroundColor: 'var(--bg-secondary)',
                borderTop: '1px solid var(--border-light)',
                padding: 'clamp(2.5rem, 6vw, 5rem) 0'
            }}
        >
            <div className="container" style={{ position: 'relative' }}>
                {/* Section Header */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={headerVariants}
                    style={{ textAlign: 'center', marginBottom: '3rem', maxWidth: '700px', marginInline: 'auto' }}
                >
                    <span className="section-tag">Sectores Clave</span>
                    <h2 style={{ marginBottom: '1.25rem' }}>
                        Desarrollo de Software a la Medida
                    </h2>
                    <p style={{ fontSize: '1.05rem', lineHeight: 1.6 }}>
                        Diseñamos sistemas que se adaptan a las reglas específicas de tu negocio.
                        Explora algunas ideas de cómo podemos automatizar las operaciones del sector que manejes.
                    </p>
                </motion.div>

                {/* Carousel Container */}
                <div
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    style={{
                        position: 'relative',
                        width: '100%',
                        marginBottom: '1.5rem'
                    }}
                >
                    {/* Carousel Viewport Wrapper */}
                    <div style={{ width: '100%', overflow: 'hidden' }}>
                        <motion.div
                            animate={{ x: `-${currentIndex * (100 / visibleCols)}%` }}
                            transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                            style={{
                                display: 'flex',
                                marginLeft: '-0.75rem',
                                marginRight: '-0.75rem',
                            }}
                        >
                            {categories.map((cat, idx) => (
                                <div
                                    key={idx}
                                    style={{
                                        flex: `0 0 ${100 / visibleCols}%`,
                                        padding: '0 0.75rem',
                                        boxSizing: 'border-box',
                                    }}
                                >
                                    <motion.div
                                        whileHover={{ boxShadow: '0 16px 48px rgba(26, 47, 110, 0.20)', borderColor: 'var(--color-green-accent)' }}
                                        style={{
                                            backgroundColor: 'var(--bg-primary)',
                                            border: '1px solid var(--border-medium)',
                                            borderRadius: 'var(--radius-lg)',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            minHeight: '440px',
                                            height: '100%',
                                            overflow: 'hidden',
                                            boxShadow: 'var(--shadow-sm)',
                                            transition: 'border-color 0.25s ease',
                                            cursor: 'default',
                                        }}
                                    >
                                        {/* Card Image Header */}
                                        <div style={{
                                            height: '190px',
                                            width: '100%',
                                            overflow: 'hidden',
                                            backgroundColor: 'var(--color-green-lightest)',
                                            borderBottom: '1px solid var(--border-light)',
                                            flexShrink: 0,
                                        }}>
                                            <img
                                                src={cat.image}
                                                alt={cat.title}
                                                style={{
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'cover',
                                                    objectPosition: 'center',
                                                    display: 'block',
                                                }}
                                            />
                                        </div>

                                        {/* Card content */}
                                        <div style={{
                                            padding: '1.5rem',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            flexGrow: 1,
                                            justifyContent: 'space-between'
                                        }}>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                                                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                                                    {cat.title}
                                                </h3>
                                                <p style={{ fontSize: '0.875rem', lineHeight: '1.5', color: 'var(--text-secondary)' }}>
                                                    {cat.description}
                                                </p>
                                            </div>

                                            {/* Bullet Features */}
                                            <ul style={{
                                                listStyle: 'none',
                                                borderTop: '1px solid var(--border-light)',
                                                paddingTop: '1rem',
                                                marginTop: '1rem',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: '0.45rem'
                                            }}>
                                                {cat.features.map((feat, fIdx) => (
                                                    <li key={fIdx} style={{ fontSize: '0.8rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-green-accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                                                            <polyline points="20 6 9 17 4 12" />
                                                        </svg>
                                                        {feat}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </motion.div>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Navigation Buttons Overlay Desktop */}
                    {maxIndex > 0 && (
                        <>
                            <button
                                onClick={handlePrev}
                                style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '-24px',
                                    transform: 'translateY(-50%)',
                                    width: '44px',
                                    height: '44px',
                                    borderRadius: '50%',
                                    backgroundColor: '#ffffff',
                                    border: '1.5px solid var(--border-medium)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    color: 'var(--text-primary)',
                                    boxShadow: '0 4px 16px rgba(26,47,110,0.14)',
                                    zIndex: 10,
                                    transition: 'background-color 0.2s, color 0.2s, transform 0.15s',
                                }}
                                className="carousel-btn prev-btn desktop-only"
                                aria-label="Anterior"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M15 18l-6-6 6-6" />
                                </svg>
                            </button>

                            <button
                                onClick={handleNext}
                                style={{
                                    position: 'absolute',
                                    top: '50%',
                                    right: '-24px',
                                    transform: 'translateY(-50%)',
                                    width: '44px',
                                    height: '44px',
                                    borderRadius: '50%',
                                    backgroundColor: '#ffffff',
                                    border: '1.5px solid var(--border-medium)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    color: 'var(--text-primary)',
                                    boxShadow: '0 4px 16px rgba(26,47,110,0.14)',
                                    zIndex: 10,
                                    transition: 'background-color 0.2s, color 0.2s, transform 0.15s',
                                }}
                                className="carousel-btn next-btn desktop-only"
                                aria-label="Siguiente"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M9 18l6-6-6-6" />
                                </svg>
                            </button>
                        </>
                    )}
                </div>

                {/* Controls Bar for Mobile & Dots indicator */}
                {maxIndex > 0 && (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.25rem', marginTop: '1.5rem' }}>
                        {/* Mobile Prev */}
                        <button
                            onClick={handlePrev}
                            style={{
                                width: '38px',
                                height: '38px',
                                borderRadius: '50%',
                                backgroundColor: '#ffffff',
                                border: '1px solid var(--border-medium)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                color: 'var(--text-primary)'
                            }}
                            className="mobile-only"
                            aria-label="Anterior"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M15 18l-6-6 6-6" />
                            </svg>
                        </button>

                        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem' }}>
                            {Array.from({ length: maxIndex + 1 }).map((_, dIdx) => (
                                <button
                                    key={dIdx}
                                    onClick={() => setCurrentIndex(dIdx)}
                                    style={{
                                        width: '10px',
                                        height: '10px',
                                        borderRadius: '50%',
                                        border: 'none',
                                        backgroundColor: currentIndex === dIdx ? 'var(--color-green-accent)' : 'var(--border-medium)',
                                        cursor: 'pointer',
                                        padding: 0,
                                        transition: 'background-color 0.2s, transform 0.2s',
                                        transform: currentIndex === dIdx ? 'scale(1.2)' : 'scale(1)',
                                    }}
                                    aria-label={`Ir a diapositiva ${dIdx + 1}`}
                                />
                            ))}
                        </div>

                        {/* Mobile Next */}
                        <button
                            onClick={handleNext}
                            style={{
                                width: '38px',
                                height: '38px',
                                borderRadius: '50%',
                                backgroundColor: '#ffffff',
                                border: '1px solid var(--border-medium)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                color: 'var(--text-primary)'
                            }}
                            className="mobile-only"
                            aria-label="Siguiente"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M9 18l6-6-6-6" />
                            </svg>
                        </button>
                    </div>
                )}
            </div>

            <style>{`
                .carousel-btn:hover {
                    background-color: var(--color-green-lightest) !important;
                    color: var(--color-green-dark) !important;
                    transform: translateY(-50%) scale(1.05) !important;
                }
            `}</style>
        </section>
    );
}
